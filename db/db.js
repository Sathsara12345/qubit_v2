const express = require("express");
const mysql = require("mysql2/promise");
const app = express();
const port = 5000;

app.use(express.json());

// Create a MySQL connection pool
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "qubit_v2",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;
