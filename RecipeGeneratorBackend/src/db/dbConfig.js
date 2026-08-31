import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()

const mongoose_con = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database Connected");
    } catch (err) {
        console.log("Database connection error:", err);
    }
};

export default mongoose_con;
