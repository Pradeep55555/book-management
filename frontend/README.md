

## **Book Management Dashboard - Frontend**

This is the **frontend** of the Book Management Dashboard. It allows users to **view, add, edit, and delete books** with a nice responsive UI.

## **Technologies Used**

* React.js
* Tailwind CSS (for styling)
* React Icons (for icons)
* React Toastify (for notifications)
* Formik + Yup (for form handling & validation)
* SweetAlert2 (for delete confirmation)
* Fetch API (to call backend APIs)


## **Setup Frontend**

1. Clone the repo & navigate to frontend:
    *   git clone <repo-url>
    *   cd frontend

2. Install dependencies:

   *    npm install

3. Start the frontend:

   *    npm run dev

Frontend will run on: ` http://localhost:5173/`

> Make sure the backend server is running at `http://localhost:4000`


## **Features**

* **Dashboard Page**

  * Displays a table of books: Title, Author, Genre, Published Year, Status.
  * Responsive layout for mobile and desktop.

* **Add / Edit Book**

  * Modal form using Formik with validation using Yup.
  * Includes icons for better UX.

* **Delete Book**

  * Confirmation popup with SweetAlert2.
  * Toast notifications on success or error.

* **Search & Filters**

  * Search books by Title or Author.
  * Filter by Genre or Status.

* **Pagination**

  * Shows 10 books per page with navigation buttons.

* **Responsive & Clean UI**

  * Tailwind CSS ensures mobile-friendly layout.
  * Gradient headers and hover effects for better UX.


## **API Integration**

* Frontend calls the backend APIs:

| Method | Endpoint        | Description    |
| ------ | --------------- | -------------- |
| GET    | /api/books      | Get all books  |
| POST   | /api/books      | Add a new book |
| PUT    | /api/books/\:id | Update a book  |
| DELETE | /api/books/\:id | Delete a book  |


## **Notes**

* Ensure backend server is running before using frontend.
* Use latest browser for best UI experience.
* All form fields are validated before submission.

