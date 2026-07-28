const fs = require('fs');
const cloudinary = require('../config/cloudinary');

// Uploads a local file to Cloudinary and removes the temp file afterwards.
const uploadToCloudinary = async (filePath, folder = 'service-marketplace') => {
  const result = await cloudinary.uploader.upload(filePath, { folder });
  fs.unlink(filePath, () => {});
  return { url: result.secure_url, publicId: result.public_id };
};

const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return;
  await cloudinary.uploader.destroy(publicId);
};

module.exports = { uploadToCloudinary, deleteFromCloudinary };
