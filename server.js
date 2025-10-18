const express = require("express");
const dotenv = require("dotenv");
const cors= require("cors");
const connectDB=require("./config/db");

dotenv.config();
const app=express();
app.use(express.json());
app.use(cors());

const userRouter= require('./routes/user.routes');
const movieRouter=require('./routes/movie.routes');
const reviewRouter= require('./routes/review.routes');

// Routes
app.use("/users", userRouter);
app.use("/movies", movieRouter);
app.use("reviews", reviewRouter);

// start server
const PORT=process.env.PORT || 8080;
app.listen(PORT,async()=>{
    await connectDB();
    console.log(`server is working on port ${PORT}`);
});