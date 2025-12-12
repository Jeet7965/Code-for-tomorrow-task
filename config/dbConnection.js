import mongoose from "mongoose";
import { config } from "dotenv";

config()

const DbConnection=async()=>{
try {
    const mongoURI=process.env.MONGO_URI;
    await mongoose.connect(mongoURI);
    console.log("mongodb connected Successfully!");
} catch (error) {
    console.error("some error to make  connection",error.message);
}
}
export default DbConnection