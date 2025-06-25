import { NextRequest, NextResponse } from 'next/server';
import { uploadToCloudinary } from '@/lib/cloudinary';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const personImage = formData.get('personImage') as File;
    const clothImage = formData.get('clothImage') as File;

    // Validate that both images are provided
    if (!personImage || !clothImage) {
      return NextResponse.json({ message: 'Both person image and cloth image are required', }, { status: 400 });
    }

    // Validate file types
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(personImage.type) || !allowedTypes.includes(clothImage.type)) {
      return NextResponse.json({ message: 'Invalid file type. Only JPEG, PNG, and WebP images are allowed', }, { status: 400 });

    }

    // Validate file sizes (max 10MB per image)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (personImage.size > maxSize || clothImage.size > maxSize) {
      return NextResponse.json({ message: 'File size too large. Maximum size is 10MB per image', }, { status: 400 });
    }


    // Convert images to buffers for Cloudinary upload
    const personImageBuffer = Buffer.from(await personImage.arrayBuffer());
    const clothImageBuffer = Buffer.from(await clothImage.arrayBuffer());

    // Upload both images to Cloudinary in parallel
    const [uploadedPersonImage, uploadedClothImage] = await Promise.all([
      uploadToCloudinary(personImageBuffer),
      uploadToCloudinary(clothImageBuffer)
    ]);


    return NextResponse.json({
      data: {
        resultImageUrl: uploadedPersonImage.secure_url,
        personImageUrl:uploadedPersonImage.secure_url,
        clothImageUrl:uploadedClothImage.secure_url
      }
    }, { status: 200 })

  } catch (error) {
    console.error('VTON API Error:', error);

    return NextResponse.json(
      {
        error: 'Internal server error during VTON processing',
        message: error instanceof Error ? error.message : 'Unknown error occurred',
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}