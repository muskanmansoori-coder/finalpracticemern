import CONTACT from "../models/contact-schema.js"

export const adminContactssController = async(req, res) => {
try {
    const adminContacts=await CONTACT.find();
    if(!adminContacts){
        return res.status(400).json({msg:"contacts are not found"})
    }
    return res.status(200).json({msg:"contacts are found successfull",data:adminContacts})
} catch (error) {
    next(error)
}
}

//deletecontactbyadmin
export const deletecontactbyadmin = async(req, res) => {
try {
    const id=req.params.id;
    const deletedContact= await CONTACT.deleteOne({_id:id});
    if(deletedContact.deletedCount === 0){
        return res.status(404).json({
            msg: "Contact not found"
        });
      }
    return res.status(200).json({msg:"deleted contact", data:deletedContact})
} catch (error) {
    next(error)
}
}
