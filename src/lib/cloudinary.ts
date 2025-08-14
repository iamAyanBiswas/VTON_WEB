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


export async function uploadToCloudinary(fileToUpload: string): Promise<CloudinaryUploadResult> {
  try {
    const result = await cloudinary.uploader.upload(fileToUpload, { folder: 'vton/upload' });
    return result as CloudinaryUploadResult;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
}



export default cloudinary;