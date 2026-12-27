import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken";
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    phone:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
    isAdmin:{
        type:Boolean,
        default:false,
    }
})
 //hash password 
userSchema.pre("save", async function () {
    //console.log("pre method", this);
    const user=this;
    if(!user.isModified("password")){
      return;
    }
try {
   
  const salt=10;
  const hashPassword=await bcrypt.hash(user.password, salt);
  user.password = hashPassword;
} catch (error) {
 console.log(error);
 
}
    
})
//create jwt token
userSchema.methods.generateToken = async function () {
    try {
        return await jwt.sign({
               userID:this._id.toString(),
                email:this.email,
                isAdmin:this.isAdmin
            },
           process.env.SACRET_KEY,
            {expiresIn:"30d"}
        )
        
    } catch (error) {
        console.log(error);
        
    }
}
//comparePassword
userSchema.methods.comparePassword = async function (pass) {
   return await bcrypt.compare(pass, this.password)
}
const USER=new mongoose.model("USER", userSchema);
export default USER;