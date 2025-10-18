const mongoose=require("mongoose");

const reviewSchema= new mongoose.Schema({
    user:{type:mongoose.Schema.Types.ObjectId, ref:"User", required:true},
    movie:{type:mongoose.Schema.Types.ObjectId, ref: "Movie", required:true},
    rating:{type:Number, required: true, min: 1, max: 5},
    comment: String,
});

reviewSchema.post(["save", "remove"], async function (){
    const Review = this.constructor;
    const Movie= mongoose.model("Movie");

    const result= await Review.aggregate([
        {$match:{movie: this.movie} },
        {$group: {_id: "$movie", avgRating:{$avg:"$rating"}}},
   ]);

   const avg= result.length > 0 ? result[0].avgRating : 0;
   await Movie.findByIdAndUpdate(this.movie, {averageRating: avg});
});

module.exports= mongoose.model("Review", reviewSchema);