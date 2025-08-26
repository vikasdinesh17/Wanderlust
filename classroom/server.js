const express =require("express");
const app=express();
const users=require("./router/user.js");
const posts=require("./router/post.js");
const cookieParser=require("cookie-parser");

app.listen(3000,()=>{
    console.log("App is listening at port 30000");
});
app.use(cookieParser());
app.get("/",(req,res)=>{
    res.send("I am rooot");
    console.dir(req.cookies);
});

app.use("/users",users);
app.use("/posts",posts);

app.get("/setcookies",(req,res)=>{
    res.cookie("greet","namaste");
    res.cookie("bramhos","Madeinindia");
    res.send("Sending cookies");
});

