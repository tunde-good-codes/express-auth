const cloudinary = require("../confiq/cloudinary");
const { uploadToCloudinary } = require("../helper/cloudinaryhelper");
const image = require("../models/image");
const fs = require("fs");
const imageUpload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(404).json({
        success: false,
        message: "no image file uploaded",
      });
    }
    // upload to cloudinary
    const { url, publicId } = await uploadToCloudinary(req.file.path);

    // store image url and publicId and userId to database - mongodb;

    const newlyCreatedImage = new image({
      url,
      publicId,
      uploadedBy: req.userInfo.userId,
    });

    await newlyCreatedImage.save();

    //delete the file from localstorage

    fs.unlinkSync(req.file.path);
    res.status(201).json({
      success: true,
      message: "uploaded successfully",
      image: newlyCreatedImage,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occurred " + e + " please check and try again",
    });
  }
};

const fetchImages = async (req, res) => {
  // pagination

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const skip = (page - 1) * limit;
  const sortBy = req.query.sortBy || "createdAt";
  const sortOrder = req.query.sortOrder === "asc" ? 1 : "-1";
  const totalImages = await image.countDocuments();
  const totalPages = Math.ceil(totalImages / limit);
  const sortObj = {};
  sortObj[sortBy] = sortOrder;

  try {
    const images = await image.find().sort(sortBy).skip(skip).limit(limit);
    if (images) {
      res.status(404).json({
        success: true,
        message: "image fetched successfully",
        currentPage: page,
        totalImages,
        totalPages,
        data: images,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "image not fetched",
    });
  }
};

const deleteImageController = async (req, res) => {
  try {
    const getCurrentImageToBeDeleted = req.params.id;
    const userId = req.userInfo.userId;

    const singleImage = await image.findById(getCurrentImageToBeDeleted);

    if (!singleImage) {
      return res.status(404).json({
        success: false,
        message: "this singleImage not found",
      });
    }

    if (singleImage.uploadedBy.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "you are not authorized to delete this image",
      });
    }

    // delete from cloudinary

    await cloudinary.uploader.destroy(singleImage.publicId);

    //delete from mongodb

    await image.findByIdAndDelete(getCurrentImageToBeDeleted);

    res.status(200).json({
      success: true,
      message: "image deleted successfully",
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "image not fetched",
    });
  }
};

module.exports = { imageUpload, fetchImages, deleteImageController };
