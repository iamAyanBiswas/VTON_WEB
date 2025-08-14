import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuid } from 'uuid'
import { CloudinaryUploadResult, uploadToCloudinary } from '@/lib/cloudinary';
import RedisQueue from '@/lib/redis';
import parseImageInput from '@/helpers/parseImageInput';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const personImageType = formData.get('personImageType')
    const garmentImageType = formData.get('garmentImageType')
    const garmentType = formData.get('garmentType')

    if (!personImageType || !garmentImageType) {
      return NextResponse.json({ message: 'personImageType and garmentImageType both are required', }, { status: 400 });
    }
    if (!garmentType) {
      return NextResponse.json({ message: 'garmentType is required', }, { status: 400 });
    }
    if (!['upper', 'lower', 'overall'].includes(String(garmentType))) {
      return NextResponse.json({ message: 'garmentType is required', }, { status: 400 });
    }

    let parsePersonImage: ParseImageType, parseGarmentImage: ParseImageType
    try {
      [parsePersonImage, parseGarmentImage] = await Promise.all([
        parseImageInput(formData, 'personImage'),
        parseImageInput(formData, 'garmentImage')
      ]);
    } catch (error) {
      return NextResponse.json({ message: String(error) || 'Unknown error occurred during image processing', }, { status: 400 });
    }

    let personImageReadyToUpload: string | undefined, garmentImageReadyToUpload: string | undefined

    if (parsePersonImage && parseGarmentImage) {
      if (parsePersonImage.source == 'file') {
        const buffer = Buffer.from(await (parsePersonImage.file).arrayBuffer())
        personImageReadyToUpload = `data:image/jpeg;base64,${buffer.toString('base64')}`
      }
      else {
        personImageReadyToUpload = parsePersonImage.url
      }
      if (parseGarmentImage.source == 'file') {
        const buffer = Buffer.from(await (parseGarmentImage.file).arrayBuffer())
        garmentImageReadyToUpload = `data:image/jpeg;base64,${buffer.toString('base64')}`
      }
      else {
        garmentImageReadyToUpload = parseGarmentImage.url
      }
    }
    else {
      return NextResponse.json({ message: 'Unknown error occurred during uploading images to cloud', }, { status: 400 });
    }

    let uploadedPersonImage: CloudinaryUploadResult | undefined, uploadedGarmentImage: CloudinaryUploadResult | undefined
    try {
      [uploadedPersonImage, uploadedGarmentImage] = await Promise.all([
        uploadToCloudinary(personImageReadyToUpload),
        uploadToCloudinary(garmentImageReadyToUpload)
      ]);
    } catch (error) {
      return NextResponse.json({ message: 'Faild upload images to cloud', }, { status: 400 });
    }
    const body = {
      id: uuid(),
      person_image_url: uploadedPersonImage.secure_url,
      cloth_image_url: uploadedGarmentImage.secure_url,
      cloth_type: String(garmentType),
      num_inference_steps: 50,
      guidance_scale: 5,
      seed: 42,
      show_type: "result only"
    }
    try {
      const redisQueue = new RedisQueue()
      await redisQueue.addJob(body)
    } catch (error) {
      console.log(error)
      return NextResponse.json({ message: 'Unable to upload job to queue', }, { status: 400 });
    }
    return NextResponse.json({
      data: {
        id: body.id,
        personImageUrl: uploadedPersonImage.secure_url,
        garmentImageUrl: uploadedGarmentImage.secure_url
      }
    }, { status: 200 })

  } catch (error) {
    console.error('VTON API Error:', error);

    return NextResponse.json(
      {
        error: 'Internal server',
        message: error instanceof Error ? error.message : 'Unknown error occurred',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}

