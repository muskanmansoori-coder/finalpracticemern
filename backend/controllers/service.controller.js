import SERVICE from "../models/services.model.js";

export const serviceController = async(req, res) =>{
    try {
        const data = await SERVICE.find();
        if(!data){
            return res.status(400).json({msg:"service data is not found"})
        }

        return res.status(200).json({msg:"this is services data", data:data})
    } catch (error) {
        next(error)
    }
}