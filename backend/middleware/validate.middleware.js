

export const validate = (schema) => async(req, res, next)=>{
try {
    const parseBody=await schema.parseAsync(req.body);
req.body=parseBody;
next();
} catch (err) {
    const status =422;
    const msg="fill the input properly";
    const extraDetails=err.issues[0].message;

    const error={
        status,
        msg,
        extraDetails
    }
    console.log(error);
    next(error)
    
}
}