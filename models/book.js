const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Book title is required"],
    trim: true,
    maxLength: [100, "Book title character is too long"],
  },
  author: {
    type: String,
    required: [true, "Book author is required"],
    trim: true,
    maxLength: [100, "Book author character is too long"],
  },
  year: {
    type: Number,
    required: [true, "Publication year is required"],
    min: [1000, "not farther than year 1000"],
    max: [new Date().getFullYear(), "can't be future year"],
  },
  createdAt:{
    type:Date,
    default: Date.now,
  }
});


module.exports = mongoose.model("Book", BookSchema);
