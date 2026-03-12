const express = require("express");
const router = express.Router();

const {
  addBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks
} = require("../controller/bookcontroller");

router.post("/books", addBook);
router.get("/books", getBooks);

// SEARCH ROUTE MUST COME BEFORE :id
router.get("/books/search", searchBooks);

router.get("/books/:id", getBookById);
router.put("/books/:id", updateBook);
router.delete("/books/:id", deleteBook);

module.exports = router;