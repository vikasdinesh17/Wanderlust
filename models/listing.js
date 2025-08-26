const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review=require("./review.js");
const listingSchema = new Schema({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        set:(v)=> v==""?
        "C:\Users\ChiranthC\Downloads\vojtech-bruzek-Yrxr3bsPdS0-unsplash.jpg": v,
    },
    price:{
        type:Number,
        required:true,
    },
    location:{
        type:String,
        required:true,
    },
    country:{
        type:String,
        required:true,
    },
    reviews:[{
        type:Schema.Types.ObjectId,
        ref:"Review",
    },
],

});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});
const listing = mongoose.model("listing",listingSchema);
module.exports =listing;