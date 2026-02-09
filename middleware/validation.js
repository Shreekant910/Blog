function validateUser(req,res,next){

    const{name,email,password} = req.body;

    if(!name || !email || !password){
        return res.status().json({
            error:"Please fill all credentials"
        })
    }

    if(name.length<3){
        return res.status(400).json({
            error: "length must have atleast 3 characters"})
    }

    if(password.length<6){
        return res.status(400).json({
            error: "length must be of > 6"
        })
    }
    next();
}

module.exports={validateUser}