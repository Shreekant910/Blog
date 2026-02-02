const express = require("express");
const router = express.Router();


router.get("/get",(req,res)=>{
    return res.json({
        message: "GET request received"
    })
})

module.exports=router;