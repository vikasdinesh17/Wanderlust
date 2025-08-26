
const express =require("express");
const router=express.Router();
//users
router.get("/",(req,res)=>{
    res.send("Get users");
});
router.get("/:id",(req,res)=>{
    res.send("get users id");
});
module.exports=router;