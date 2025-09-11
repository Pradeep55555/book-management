import React from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { FiEdit, FiTrash2 } from "react-icons/fi"; 

const BookTable = ({ books, loading, onEdit, onRefresh }) => {
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await fetch(`http://localhost:4000/api/books/${id}`, { method: "DELETE" });
        toast.success("Book deleted successfully!");
        onRefresh();
      } catch (error) {
        console.error(error);
        toast.error("Failed to delete book.");
      }
    }
  };

  if (loading) return <p className="text-center py-4">Loading...</p>;
  if (books.length === 0) return <p className="text-center py-4">No books found.</p>;

  return (
    <div className="overflow-x-auto rounded shadow-lg border border-gray-200">
      <table className="w-full text-left border-collapse min-w-max">
        <thead className="bg-gradient-to-r from-blue-200 via-blue-300 to-blue-200">
          <tr>
            <th className="px-4 py-2 font-semibold text-gray-700 whitespace-nowrap">Title</th>
            <th className="px-4 py-2 font-semibold text-gray-700 whitespace-nowrap">Author</th>
            <th className="px-4 py-2 font-semibold text-gray-700 whitespace-nowrap">Genre</th>
            <th className="px-4 py-2 font-semibold text-gray-700 whitespace-nowrap">Year</th>
            <th className="px-4 py-2 font-semibold text-gray-700 whitespace-nowrap">Status</th>
            <th className="px-4 py-2 font-semibold text-gray-700 whitespace-nowrap">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr
              key={book.id}
              className={`transition-colors ${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100`}
            >
              <td className="px-4 py-2 whitespace-nowrap overflow-hidden text-ellipsis">{book.title}</td>
              <td className="px-4 py-2 whitespace-nowrap overflow-hidden text-ellipsis">{book.author}</td>
              <td className="px-4 py-2 whitespace-nowrap overflow-hidden text-ellipsis">{book.genre}</td>
              <td className="px-4 py-2 whitespace-nowrap overflow-hidden text-ellipsis">{book.published_year}</td>
              <td className="px-4 py-2 whitespace-nowrap">
                <span
                  className={`px-2 py-0.5 rounded-full text-sm font-medium ${
                    book.status === "Available"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {book.status}
                </span>
              </td>
              <td className="px-4 py-2 flex gap-2 whitespace-nowrap">
                
                <button
                  onClick={() => onEdit(book)}
                  className="p-1 rounded transition transform hover:scale-110"
                >
                  <FiEdit className="text-yellow-500 hover:text-yellow-700" size={20} />
                </button>

                
                <button
                  onClick={() => handleDelete(book.id)}
                  className="p-1 rounded transition transform hover:scale-110"
                >
                  <FiTrash2 className="text-red-500 hover:text-red-700" size={20} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookTable;
