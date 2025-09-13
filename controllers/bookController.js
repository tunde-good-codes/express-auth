const Book = require("../models/book");

const createNewBook = async (req, res) => {
  try {
    const newBookFormData = req.body;
    const newlyCreatedBook = await Book.create(newBookFormData);
    if (newBookFormData) {
      res.status(201).json({
        success: true,
        message: "book added successfully",
        data: newlyCreatedBook,
      });
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: e.message,
    });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const allBooks = await Book.find({});
    if (allBooks.length > 0) {
      res.status(200).json({
        success: true,
        message: "books fetched!",
        data: allBooks,
      });
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: e.message,
    });
  }
};

const getSingleBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const singleBook = await Book.findById(bookId);

    if (!singleBook) {
      return res.status(404).json({
        success: false,
        message: "single book not fetched",
      });
    }

    res.status(200).json({
      success: true,
      message: "single book fetched",
      data: singleBook,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: e.message,
    });
  }
};
const deleteSingleBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const deletedBook = await Book.findByIdAndDelete(bookId);

    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: "single book not deleted",
      });
    }

    res.status(200).json({
      success: true,
      message: "single book fetched",
      data: deletedBook,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: e.message,
    });
  }
};

const updateSingleBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const bookFormData = req.body;
    const updatedBook = await Book.findByIdAndUpdate(bookId, bookFormData, {
      new: true,
    });

    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: "book not found with this id",
      });
    }

    res.status(200).json({
      success: true,
      message: "book updated successfully",
      data: updatedBook,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: e.message,
    });
  }
};

module.exports = {
  createNewBook,
  getAllBooks,
  getSingleBook,
  deleteSingleBook,
  updateSingleBook,
};
