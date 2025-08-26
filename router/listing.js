const express =require("express");
const router=express.Router();
const Listing=require("../models/listing.js");
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {listingSchema,reviewSchema}=require("../schema.js");
const methodOverride=require("method-override");
//index route
router.get("/",  wrapAsync(async(req,res)=>{
    const allListings= await Listing.find({});
    res.render("listings/index.ejs",{allListings});
}));

const validateListing=(req,res,next)=>{
    let {error} = listingSchema.validate(req.body);
    
    if (error) {
        throw new ExpressError(400,error);
    }
    else{
        next();
    }
};

//New route
router.get("/new",(req,res)=>{
    res.render("listings/new");
});

//Show route
router.get("/:id", wrapAsync(async (req,res)=>{
    const {id}=req.params;
    const Listings = await Listing.findById(id).populate("reviews");
    res.render("listings/show.ejs",{Listings});
}));

//New Route
router.post("/",validateListing,wrapAsync(async (req,res)=>{
    // const{title,description,image,price,location,country}=req.body;
    //let newListing =req.body;
    //new Listing(newListing); instead of the above two lines we are using the line below

    const newlisting=new Listing(req.body.Listing);
    await newlisting.save();
    res.redirect("/listing");
}));

//edit Route
router.get("/:id/edit", wrapAsync(async (req,res)=>{
    const {id}=req.params;
    const Listings = await Listing.findById(id);
    res.render("listings/edit.ejs",{Listings})
}));

// Update route
router.put("/:id", validateListing,wrapAsync(async(req,res)=>{
    const {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.Listing});
    res.redirect(`/listing/${id}`);
}
));
//Delete route
router.delete("/:id", wrapAsync(async(req,res)=>{
    const {id}=req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listing");
}));
module.exports=router;