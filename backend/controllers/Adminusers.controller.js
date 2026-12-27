import USER from "../models/user-schema.js"

export const adminUsersController = async(req, res) => {
try {
    const adminUsers = await USER.find();
    if(!adminUsers){
        return res.status(400).json({msg:"users are not found"})
    }
    return res.status(200).json({msg:"users are found successfull",data:adminUsers})
} catch (error) {
    next(error)
}
}
export const deleteuserbyadmin = async(req, res) => {
try {
    const id= req.params.id;
  const deleteUser=await USER.deleteOne({_id:id});
  if(deleteUser.deletedCount === 0){
    return res.status(404).json({
        msg: "User not found"
    });
  }
  res.status(200).json({
    msg: "User deleted successfully",
    data: deleteUser
});
} catch (error) {
    next(error)
}
}
export const singleUserController = async(req, res) => {
    try {
        const id=req.params.id;
        const singleUser=await USER.findOne({_id:id},{password:0});
        if(!singleUser){
            return res.status(400).json({msg:"userdata is not found"})
        }
        res.status(200).json({msg:"singleuser data", data:singleUser})
    } catch (error) {
        next(error)
    }
}

export const updatesingleUserController = async(req, res) => {
    try {
        const id=req.params.id;
        const data=req.body;
        const updateuser = await USER.updateOne({_id:id},{$set:data});
        if(updateuser.modifiedCount === 0){
            return res.status(200).json({msg:"updation is not done"})
        }
        return res.status(200).json({msg:"updated user", data:updateuser})
    } catch (error) {
        next(error);
    }
}