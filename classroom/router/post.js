const express =require("express");
const router=express.Router();
//post
router.get("/",(req,res)=>{
    res.send("Get posts");
});
router.get("/:id",(req,res)=>{
    res.send("Get posts id");
});
router.post("/",(req,res)=>{
    res.send("Post for  posts");
});
module.exports=router;
