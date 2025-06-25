import { v2 as cloudinary } from 'cloudinary';

 // Check if Cloudinary is configured
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        throw new Error('CLOUDINARY config is wrong')
    }

// Configure Cloudinary with the approach you specified
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET
});

export interface CloudinaryUploadResult {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  created_at: string;
  bytes: number;
}


export async function uploadToCloudinary(buffer: Buffer): Promise<CloudinaryUploadResult> {
  try {
    // Convert buffer to base64 data URI
    const base64Data = `data:image/jpeg;base64,${buffer.toString('base64')}`;
    
    const result = await cloudinary.uploader.upload(base64Data,{folder:'vton/upload'});

    console.log('Cloudinary upload success:', {
      public_id: result.public_id,
      secure_url: result.secure_url,
      width: result.width,
      height: result.height,
      bytes: result.bytes
    });

    return result as CloudinaryUploadResult;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
}



export default cloudinary;