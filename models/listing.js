const mongoose = require("mongoose");
const review = require("./review");
const { string } = require("joi");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  
    title: String,
    description: String, 
    image: {
        url: String,
        filename : String,
    },
    price: Number,
    location: String,
    country: String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
           ref: "review",
        },
    ],
    owner :{
        type : Schema.Types.ObjectId,
        ref: "user",
    },
});

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await review.deleteMany({_id :{$in: listing.reviews}});
    };
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;



