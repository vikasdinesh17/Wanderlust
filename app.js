const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const Listing=require("./models/listing.js");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const ExpressError=require("./utils/ExpressError.js");

const listings=require("./router/listing.js");
const reviews=require("./router/review.js");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"\public")));
app.use(express.urlencoded({extended:true}))
app.use(methodOverride('_method'));
app.engine("ejs",ejsMate);

main().then(()=>{console.log("connection sucessfull")}).
catch((err)=>{console.log(err)});


async function main(){
    mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

app.get("/",(req,res)=>{
    res.send("ROUTE is working")
});

app.get("/testlistings",async (req,res)=>{
    res.send("test passed");
});

app.use("/listing",listings);
app.use("/listing/:id/reviews",reviews);


app.all("*",(req,res,next)=>{
    next(new ExpressError(404,"Page not Found! "));
});

app.use((err,req,res,next)=>{
    let{statusCode=505,message="Something went wrong"}=err;
    // res.status(statusCode).send(message);
    res.status(statusCode).render('error.ejs',{message})
});

app.listen(8080,()=>{
    console.log("app is listening at port 8080");
});

