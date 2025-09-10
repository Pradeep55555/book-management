
const express = require('express');
const router = express.Router();
const { addBook, getBooks, getBook, updateBook, deleteBook } = require('../controllers/bookController');


router.post('/books', addBook);

router.get('/books', getBooks);

router.get('/books/:id', getBook);

router.put('/books/:id', updateBook);

router.delete('/books/:id', deleteBook);

module.exports = router;
