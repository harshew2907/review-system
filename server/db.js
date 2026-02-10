const mysql = require('mysql2');
const path = require('path');
// This forces Node to find the .env file in the root directory
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Immediate connection test
pool.getConnection((err, connection) => {
    if (err) {
        console.error("!!! DATABASE CONNECTION FAILED !!! Check if XAMPP/MySQL is running.");
        console.error("Error Detail:", err.message);
    } else {
        console.log("--- DATABASE CONNECTED SUCCESSFULLY: " + process.env.DB_NAME + " ---");
        connection.release();
    }
});

module.exports = pool.promise();