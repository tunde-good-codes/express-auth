const cloudinary = require("../confiq/cloudinary");

const uploadToCloudinary = async (filePath) => {
  try {
    const result = await cloudinary.uploader.upload(filePath);
    return {
      url: result.secure_url,
      publicId: result.public_id,
    };
  } catch (e) {
    console.error("failed to upload to cloudinary " + e);
    throw new Error("failed to upload to cloudinary " + e);
  }
};

module.exports = {
  uploadToCloudinary,
};
