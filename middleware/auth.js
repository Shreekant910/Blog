
const jwt = require('jsonwebtoken')

const express = require("express")

function isAuthenticated(req,res,next){
try{
    const token = req.headers.authorization?.split(' ')[1];
console.log(token);
    if(!token){
        return res.status(401).json({
            error: "invalid token"
        })
    }
    const decode = jwt.verify(token,"seceret");
    req.userId = decode;
    next();
}catch(error){
    return res.status(401).json({
        error: error
    })
}
}

module.exports= {isAuthenticated}