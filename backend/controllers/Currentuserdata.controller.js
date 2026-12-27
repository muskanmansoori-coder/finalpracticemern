export const Currentuserdata = async(req, res) => {
    try {
        const userData=await req.user;
        if(!userData){
           return res.status(400).json({msg:"current user is not found"});
        }
        return res.status(200).json({msg:"current user",data:userData});

    
    } catch (error) {
   console.log(error);
   
        
    }
}