import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;

    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "image",
      folder: "chat_app",
    });

    // Remove local file after upload
    try {
      fs.unlinkSync(localFilePath);
    } catch (e) {
      // ignore unlink errors
    }

    return response; // controller can read response.secure_url
  } catch (error) {
    console.log("Cloudinary Upload Error:", error);
    if (localFilePath) {
      try {
        fs.unlinkSync(localFilePath);
      } catch (e) {}
    }
    return null;
  }
};

export default uploadOnCloudinary;
