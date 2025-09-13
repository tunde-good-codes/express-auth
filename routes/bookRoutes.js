const express = require("express");
const { createNewBook, getAllBooks, getSingleBook, updateSingleBook, deleteSingleBook } = require("../controllers/bookController");

const router = express.Router();


// routes related to book only

router.get("/", getAllBooks)
 router.get("/:id",getSingleBook)
router.post("/", createNewBook)
router.put("/update/:id", updateSingleBook)
router.delete("/delete/:id", deleteSingleBook)

module.exports = router;