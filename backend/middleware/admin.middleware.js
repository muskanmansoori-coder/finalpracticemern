export const adminMiddleware = async (req, res, next) => {
    try {
        const currentUserIsAdmin=req.user.isAdmin;
   console.log("currentUserIsAdmin:",req.user.isAdmin);
   

if(!currentUserIsAdmin){
    return res.status(403).json({ msg: "Access denied. Admin only."})
}

      next() 

        

    } catch (error) {
        next(error);
    }
};