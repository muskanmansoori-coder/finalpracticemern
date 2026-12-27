import bcrypt from "bcryptjs";
import USER from "../models/user-schema.js";
import jwt from "jsonwebtoken"
export const register  = async(req, res) => {
try {
  const {username, email, phone, password}=req.body; 
  const userExist = await USER.findOne({email:email}) 
  if(userExist){
    return res.status(400).json({msg:"user already exist"})
  }
  //hash password 
  //const salt=10;
  //const hashPassword=await bcrypt.hash(password, salt)

 const newUser = await USER.create({username, email, phone, password})
//create jsonwebtoken
//const generatetoken = async() => {
  //  return await jwt.sign({
    //    userID:newUser._id.toString(),
      //  email:newUser.email,
        //isAdmin:newUser.isAdmin
    //},
   //process.env.SACRET_KEY,
    //{expiresIn:"30d"}
//)
//}
 //const token=await generatetoken()
 //return res.status(200).json({ msg: "register successfully",data: newUser, token:token});
  return res.status(200).json({ msg: "register successfully",data: newUser, token:await newUser.generateToken(), userId:newUser._id.toString()});
} catch (error) {
  next(error);
    
}
}

export const home  = async(req, res) => {
    try {

      return res.status(200).json({msg:"home page"})
    } catch (error) {
      next(error);
        
    }
    }
    //login
    export const login =async (req, res) => {
try {
  const{email, password}=req.body;

const userExist = await USER.findOne({email:email}) 

if(!userExist){
  return res.status(400).json({msg:"invalid email or password"})
}
//compare password
//const user=await bcrypt.compare(password,userExist.password);
const user=await userExist.comparePassword(password);
if(user){
  return res.status(200).json({msg:"login successfully", token:await userExist.generateToken(), userId:userExist._id.toString()})
}
else{
  return res.status(400).json({msg:"invalid credentials"})
}
} catch (error) {
  //return res.status(500).json({msg:"internal server error"})
  next(error);
}


    }