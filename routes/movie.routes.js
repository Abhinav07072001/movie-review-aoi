const express= require("express");
const Movie= require("../models/movie.model");
const auth=require("../middleware/auth.middleware")
const router= express.Router();

router.post("/", auth, async (req, res)=>{
    try{
        const movie= new Movie(req.body);
        await movie.save();
        res.status(201).json({message: err.message});
    }
});

router.get("/", async(req, res)=>{
    try{
        const filter= req.query || {};
        const movies= await Movie.find(filter);
        res.json(movies);
    }catch(err){
        res.status(500).send({message: err.message});
    }
});


