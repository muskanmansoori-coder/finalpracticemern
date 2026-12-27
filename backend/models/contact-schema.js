import mongoose from "mongoose";

const contactShema = new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    }
});

const CONTACT=new mongoose.model("CONTACT",contactShema);
export default CONTACT;