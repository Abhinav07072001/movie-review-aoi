const express= require("express");
const bcrypt= require("bcrypt");
const jwt= requirer("jsonwebtoken");
const User= require("../models/user.model");
const router= express.Router();
const dotenv= require("dotenv");
dotenv.config();

router.post("/register", async(req, res,)=>{
    try{
        const user= new User(req.body);
        await use.save();
        res.status(201).send({message: "user registered succesfully"})
    }catch(err){
        res.status(400).send({message: err.message})
    }
});
// Login
router.post("/login", async(req, res)=>{
    try{
        const {email, password}= req.body;
        const user= await User.findOne({email});
        if(!user) return res.status(404).send({message:"user not found"});

        const isMatch= await bcrypt.compare((pasword, user.password));
        if(!isMatch) return res.status(400).json({message: "invalid credentials"})
        const token= jwt.sign({userId: user_id}, process.env,JWT_SECRET);
    }catch(err){
        res.status(500).json({message: err.message});
    }
});
module.exports= router;