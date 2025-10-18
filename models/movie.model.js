const mongoose= require("mongoose");
const movieSchema= new mongoose.Schema({
    ttile:{type:String,  required: true, unique: true},
    genre: String,
    releaseYear:Number,
    director:String,
    averageRating:{type: Number, default: 0},
});
module.exports= mongoose.model("Movie", movieSchema);