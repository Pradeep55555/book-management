import React, { useEffect } from "react";
import { toast } from "react-toastify";
import { FiBook, FiUser, FiTag, FiCalendar, FiCheckCircle, FiX, FiPlus, FiCheck } from "react-icons/fi";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";


const BookSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  author: Yup.string().required("Author is required"),
  genre: Yup.string().required("Genre is required"),
  published_year: Yup.number()
    .typeError("Year must be a number")
    .required("Published year is required")
    .min(1000, "Enter a valid year")
    .max(new Date().getFullYear(), "Year cannot be in the future"),
  status: Yup.string().oneOf(["Available", "Issued"], "Invalid status"),
});

const BookForm = ({ book, onClose, onRefresh }) => {
 
  const initialValues = {
    title: book?.title || "",
    author: book?.author || "",
    genre: book?.genre || "",
    published_year: book?.published_year || "",
    status: book?.status || "Available",
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const method = book ? "PUT" : "POST";
      const url = book
        ? `http://localhost:4000/api/books/${book.id}`
        : "http://localhost:4000/api/books";

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      toast.success(`Book ${book ? "updated" : "added"} successfully!`);
      onRefresh();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Operation failed!");
    }
    setSubmitting(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50 p-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-2xl overflow-hidden relative transition-transform transform scale-100">
       
        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-4 flex justify-between items-center">
          <h2 className="text-xl md:text-2xl font-bold text-white">
            {book ? "Edit" : "Add"} Book
          </h2>
          <button onClick={onClose} className="text-white hover:text-gray-200">
            <FiX size={24} />
          </button>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={BookSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="p-4 space-y-3">
             
              <div className="flex items-center gap-2 border rounded px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-400 transition">
                <FiBook className="text-gray-400" />
                <Field
                  type="text"
                  name="title"
                  placeholder="Title"
                  className="w-full outline-none text-sm md:text-base"
                />
              </div>
              <ErrorMessage name="title" component="div" className="text-red-500 text-sm" />

         
              <div className="flex items-center gap-2 border rounded px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-400 transition">
                <FiUser className="text-gray-400" />
                <Field
                  type="text"
                  name="author"
                  placeholder="Author"
                  className="w-full outline-none text-sm md:text-base"
                />
              </div>
              <ErrorMessage name="author" component="div" className="text-red-500 text-sm" />

            
              <div className="flex items-center gap-2 border rounded px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-400 transition">
                <FiTag className="text-gray-400" />
                <Field
                  type="text"
                  name="genre"
                  placeholder="Genre"
                  className="w-full outline-none text-sm md:text-base"
                />
              </div>
              <ErrorMessage name="genre" component="div" className="text-red-500 text-sm" />

              
              <div className="flex items-center gap-2 border rounded px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-400 transition">
                <FiCalendar className="text-gray-400" />
                <Field
                  type="number"
                  name="published_year"
                  placeholder="Published Year"
                  className="w-full outline-none text-sm md:text-base"
                />
              </div>
              <ErrorMessage name="published_year" component="div" className="text-red-500 text-sm" />

             
              <div className="flex items-center gap-2 border rounded px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-400 transition">
                <FiCheckCircle className="text-gray-400" />
                <Field
                  as="select"
                  name="status"
                  className="w-full outline-none bg-transparent text-sm md:text-base"
                >
                  <option value="Available">Available</option>
                  <option value="Issued">Issued</option>
                </Field>
              </div>
              <ErrorMessage name="status" component="div" className="text-red-500 text-sm" />

             
              <div className="flex justify-end gap-2 mt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex items-center gap-1 px-4 py-1.5 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition text-sm md:text-base"
                >
                  <FiX />
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-1 px-4 py-1.5 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm md:text-base"
                >
                  {book ? <FiCheck /> : <FiPlus />}
                  {book ? "Update" : "Add"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default BookForm;





