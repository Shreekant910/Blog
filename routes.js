const express = require("express");
const router = express.Router();


let users = [
  { id: 1, name: 'Amit', email: 'amit@gmail.com' },
  { id: 2, name: 'Priya', email: 'priya@gmail.com' }
];

router.get("/get",(req,res)=>{
    return res.json({
    users
    })
})

router.get("/about",(req,res)=>{

    return res.json({
        name: 'blog page',
        version: '3.99',
        author: 'ahree'
    })
})

router.get("/users/:id",(req,res)=>{
    // const userId = parseInt(req.params.id);
        const userId = req.params.id;

    const user = users.find(u =>u.id == userId);    
    if(user){return res.json({user})}else{
        return res.json({
            error : "user dosent exist"
        })
    }
    

})

//Multiple parameters
router.get("/posts/:postid/comments/:commentid",(req,res)=>{
    const {postid,commentid}= req.params;
    return res.json({
        postid:postid,
        commentid:commentid
    })
})


// query 
router.get("/products",(req,res)=>{
    const page = req.query.page;
    const limit = req.query.limit;

    return res.json({
        message: 'query recieved',
        limit: limit,
        page: page
    })
})

//post

router.post("/user",(req,res)=>{
    const {name,age}=req.body;

    if(!name ||!age){
        return res.status(400).json({
            error: "please enter the fields"
        })
    }
        const newUser={
            id : users.length+1,
            name: name,
            age: age
        }
        users.push(newUser);
        // const user = [...users,newUser]
        return res.status(201).json({
            message: "user created successfully",
            user: users
        })
    })

    router.put("/user/:id",(req,res)=>{
    const userId = parseInt(req.params.id);
    const {name,age}= req.body;
    const userIndex = users.find(u => u.id === userId);
    if(userIndex === -1){
        return res.status(404).json({
            error: "user not found"
        })
    }
        userIndex.name=name;
        userIndex.age=age;  
    return res.json({
        message:"updated user",
        user: userIndex
    })
    })

    router.patch("/user/:id",(req,res)=>{
        const userID = parseInt(req.params.id);
        const user = users.find(u=>u.id===userID);
        if(!user){
            return res.status(404).json({
                error: "user not found"
            })
        }
        if(req.body.name){
            user.name = req.body.name;
        }
        if(req.body.age){
            user.age = req.body.age;
        }

        return res.json({
            message: "user updated successfully",
            user: user
        })
    })

module.exports=router;