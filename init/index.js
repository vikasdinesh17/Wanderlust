const mongoose = require("mongoose");
const initdata = require("./data.js");
const listing=require("../models/listing.js");

main().then(()=>{console.log("connection sucessfull")}).
catch((err)=>{console.log(err)});

async function main(){
    mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

const initDb= async ()=>{
    await listing.deleteMany({});
    await listing.insertMany(initdata.data);
    console.log("insert");
};
initDb();