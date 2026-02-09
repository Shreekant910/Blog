const mysql2 = require('mysql2/promise')

const pool = mysql2.createPool({
    host:"localhost",
    port: 3306,
    user:"root",
    password:"Test_12345678",
    database:"blogapi",
    waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0
});

module.exports=pool;