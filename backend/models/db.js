
const mysql = require('mysql2');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../.env') });


const connection = mysql.createConnection({
  host: process.env.DB_HOST ,
  port: process.env.DB_PORT ,
  user: process.env.DB_USER ,
  password: process.env.DB_PASSWORD ,
  database: process.env.DB_NAME ,
});

connection.connect((err) => {
  if (err) {
    console.error('Unable to connect DB:', err.message);
    return;
  }
  console.log('Database connected successfully!!!!!!!!!!!!!!!');
});

module.exports = connection;
