const jwt = require("jsonwebtoken");
const dotenv= require("dotenv");
dotenv.config();

const auth= (req, res,next)=>{
    const token= req.headers.authorization?.split(" ")[1];
    if(!token) return res.status(401).send({message: "token missing"});

    try{
        const decoded= jwt.verify(token, process.env.JWT_SECRET);
        req.users= decoded;
        next();
    }catch(err){
        res.status(401).send({message:" Invalid token"});
    }
};

module.exports= auth;