
const connection = require('../models/db.js');

const addBook = (req, res) => {
  const { title, author, genre, published_year, status } = req.body;

  const insertQuery = 'INSERT INTO books (title, author, genre, published_year, status) VALUES (?, ?, ?, ?, ?)';
  connection.query(insertQuery, [title, author, genre, published_year, status], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    return res.status(201).json({ message: "Book added successfully", bookId: result.insertId });
  });
};

const getBooks = (req, res) => {
  const sql = 'SELECT * FROM books';
  connection.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    return res.json(results);
  });
};

const getBook = (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT * FROM books WHERE id = ?';
  connection.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    if (results.length === 0) return res.status(404).json({ message: "Book not found" });
    return res.json(results[0]);
  });
};

const updateBook = (req, res) => {
  const { id } = req.params;
  const { title, author, genre, published_year, status } = req.body;

  const sql = 'UPDATE books SET title=?, author=?, genre=?, published_year=?, status=? WHERE id=?';
  connection.query(sql, [title, author, genre, published_year, status, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Book not found" });
    return res.json({ message: "Book updated successfully" });
  });
};

const deleteBook = (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM books WHERE id=?';

  connection.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Book not found" });
    return res.json({ message: "Book deleted successfully" });
  });
};

module.exports = { addBook, getBooks, getBook, updateBook, deleteBook };
