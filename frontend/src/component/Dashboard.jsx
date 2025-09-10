import React, { useEffect, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";
import BookTable from "./BookTable";
import BookForm from "./BookForm";

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showForm, setShowForm] = useState(false);


  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");


  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 10;

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/books");
      const data = await res.json();
      setBooks(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  
  const filteredBooks = books
    .filter((book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
    )
    .filter((book) => (genreFilter ? book.genre === genreFilter : true))
    .filter((book) => (statusFilter ? book.status === statusFilter : true));

  
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">
    
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
       
        <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text leading-tight">
          Book Management Dashboard
        </h1>

        
        <button
          onClick={() => {
            setSelectedBook(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded shadow transition text-sm"
        >
          <FiPlus size={18} />
          Add Book
        </button>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">

        <div className="relative w-full md:w-64">
          <FiSearch className="absolute top-1/2 left-2.5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title or author"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border px-9 py-1.5 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
          />
        </div>

       
        <div className="flex flex-wrap gap-2">
          <select
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value)}
            className="border px-2 py-1.5 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
          >
            <option value="">All Genres</option>
            {[...new Set(books.map((b) => b.genre))].map((genre) => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border px-2 py-1.5 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
          >
            <option value="">All Status</option>
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>
        </div>
      </div>

   
      <div className="bg-white rounded shadow overflow-x-auto">
        <BookTable
          books={currentBooks}
          loading={loading}
          onEdit={(book) => {
            setSelectedBook(book);
            setShowForm(true);
          }}
          onRefresh={fetchBooks}
        />
      </div>

     
      <div className="flex justify-end gap-2 mt-3 items-center">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="p-1.5 border rounded disabled:opacity-50 hover:bg-gray-200 transition"
        >
          <AiOutlineLeft size={18} />
        </button>
        {[...Array(totalPages)].map((_, idx) => (
          <button
            key={idx}
            className={`px-2 py-1 border rounded transition text-sm ${
              currentPage === idx + 1 ? "bg-blue-500 text-white" : "hover:bg-gray-200"
            }`}
            onClick={() => setCurrentPage(idx + 1)}
          >
            {idx + 1}
          </button>
        ))}
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="p-1.5 border rounded disabled:opacity-50 hover:bg-gray-200 transition"
        >
          <AiOutlineRight size={18} />
        </button>
      </div>

      {showForm && (
        <BookForm
          book={selectedBook}
          onClose={() => setShowForm(false)}
          onRefresh={fetchBooks}
        />
      )}
    </div>
  );
};

export default Dashboard;

