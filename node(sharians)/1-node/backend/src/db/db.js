const mongoose = require("mongoose")
async function connectDB(){
    await mongoose.connect("mongodb+srv://DARSHITA:TefDkUyQwcRkPJkJ@sherians.gcjyacu.mongodb.net/project-1")
    console.log("connected to db");
    
}
module.exports=connectDB