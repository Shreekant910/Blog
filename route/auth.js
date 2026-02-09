const express = require("express")
const authRoute = express.Router();
const fs = require('fs').promises;
const path = require('path');
const bcrypt = require('bcryptjs');
const USERS_FILE = path.join(__dirname, '../data/users.json');
const {validateUser} = require("../middleware/validation")
const jwt = require("jsonwebtoken")
const {isAuthenticated} = require("../middleware/auth")
// Helper functions
async function readUsers() {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
}


authRoute.post('/register',validateUser,async (req,res)=>{
try{
    const {name,email,password} = req.body;
        const users = await readUsers();
        
    const existingUser = users.find(u=>u.email===email);
    if(existingUser){
        return res.status(409).json({
            error:"User already exist"
        })
    }

    const hashedPassword = bcrypt.hash(password,10);

    const newUser={
        id:users.length+1,
        name:name,
        email:email,
        password:hashedPassword
    }

    users.push(newUser);
    await writeUsers(users);

    const {password:_, ...restData}=newUser

    return res.status(201).json({
        message: "User registered successfully",
        data:restData
    })
}catch{error}{
     res.status(500).json({ error: 'Server error' });
}

})


authRoute.post('/login',async(req,res)=>{
    try{
        const {email,password}= req.body;
        const users = await readUsers();
        
        const user = users.find(u=>u.email===email);

        if(!user){
            return res.status(400).json({
                error: "Invalid email or password"
            })
        }
            const verifyPass = bcrypt.compare(password,user.password);
            if(!verifyPass){
                return res.status(400).json({
                    error: "Invalid email or password"
                })
            }
const token = jwt.sign(user.id,"secret");

            return res.status(200).json({
                message: "Login successful",
                id:user.id,
                name:user.name,
                email:user.email,
                token:token
            })

    }catch(error){
     res.status(500).json({ error: 'Server error' });

    }
})

authRoute.get('/allusers',isAuthenticated, async (req,res)=>{
    console.log("heree")
    const user = await readUsers();

    return res.json({
        user
    })
})


module.exports= authRoute