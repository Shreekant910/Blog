const pool = require("./db")

async function creatTable(){
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(50) NOT NULL,
            email VARCHAR(100) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL
            )`);
             

       await pool.query(`
        CREATE TABLE IF NOT EXISTS posts(
        id INT AUTO_INCREMENT PRIMARY KEY,
         user_id INT NOT NULL,
        title VARCHAR(50) NOT NULL,
        content VARCHAR(50) NOT NULL,
        author VARCHAR(50) NOT NULL,
        likes INT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE 
        )
        `) 

        process.exit(0);     
    }
    catch(error){
            console.error("Error creating tables:", error.message);
  process.exit(1);
    }
}

creatTable();


