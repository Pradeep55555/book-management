
# **Book Management Dashboard - Backend**

This is the **backend** for the Book Management Dashboard project. It provides APIs to **manage books** using **MySQL database**.


## **Technologies Used**

* Node.js
* Express.js
* MySQL2
* CORS
* dotenv
* Nodemon (for development)


## **Database Setup**

1. Create a database in MySQL, for example:

   * sql query :  **CREATE DATABASE book_management;**  


2. Create a table `books`:

```sql
Create Table: CREATE TABLE `books` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `author` varchar(255) NOT NULL,
  `genre` varchar(100) NOT NULL,
  `published_year` year NOT NULL,
  `status` enum('Available','Issued') DEFAULT 'Available',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
)
```

3. Update `.env` file with your MySQL credentials:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=book_management
PORT=4000

```


## **Setup Backend**

1. Clone the repo & navigate to backend:

```
git clone <repo-url>
cd backend
```

2. Install dependencies:

```
npm install
```

3. Start server:

```
npm start
```

Server will run on: `http://localhost:4000`

---

## **API Endpoints**

| Method | Endpoint        | Description    |
| ------ | --------------- | -------------- |
| GET    | /api/books      | Get all books  |
| POST   | /api/books      | Add a new book |
| PUT    | /api/books/\:id | Update a book  |
| DELETE | /api/books/\:id | Delete a book  |

### Example Book JSON

```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "genre": "Classic",
  "published_year": 1925,
  "status": "Available"
}
```

---

## **Notes**

* Make sure MySQL is running and credentials in `.env` are correct.
* You can test APIs using **Postman** or any API client.
* Server handles basic CRUD operations for books.

---
