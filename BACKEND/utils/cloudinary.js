import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadMedia = async (file) => {
  try {
    const result = await cloudinary.uploader.upload(file, {
      resource_type: 'auto', // Automatically detect the resource type (image, video, etc.)
    });
    return result;
  } catch (error) {
    console.error('Error uploading media to Cloudinary:', error);
    throw new Error('Failed to upload media');
  }
}

export const deleteMediaFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error('Error deleting media from Cloudinary:', error);
    throw new Error('Failed to delete media');
  }
}

export const deleteVideoFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: 'video', // Specify that the resource is a video
    });
  } catch (error) {
    console.error('Error deleting video from Cloudinary:', error);
    throw new Error('Failed to delete video');
  }
}