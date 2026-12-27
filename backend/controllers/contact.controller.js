
import CONTACT from "../models/contact-schema.js";

export const contact = async(req, res) => {
try {
    
        const {username, email, message} =req.body;
        const contactData=await CONTACT.create({username, email, message});
        return res.status(200).json({msg:"contact data", data:contactData})
} catch (error) {
    next(error)
}
}