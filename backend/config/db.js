import mongoose from "mongoose";

export const connectdb = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("database connected successfully");
        
    } catch (error) {
        console.log(`database is not connected successfully ${error}`);
        process.exit(1);
    }
}