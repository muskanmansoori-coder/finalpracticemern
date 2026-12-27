import jwt from "jsonwebtoken";
import USER from "../models/user-schema.js";

export const authMiddleware =async(req, res, next) =>{
const token= req.header("Authorization")
if(!token){
    return res.status(401).json({msg:"unAuthorized, token is not provided"})
}
console.log("token:",token);
const jwtToken=token.replace("Bearer ", "");
console.log("jwtToken:",jwtToken);

try {
   const isVerified= jwt.verify(jwtToken, process.env.SACRET_KEY);
   console.log("isVerified",isVerified);

   const userData=await USER.findOne({email:isVerified.email},{password:0});
   console.log("userData",userData);
   
   req.user=userData;
   req.token = token;
   req.userID =userData._id; 
    next();
} catch (error) {
    return res.status(401).json({msg:"unAuthorized, Invali token"})
    
}

}