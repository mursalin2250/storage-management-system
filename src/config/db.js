import mongoose from "mongoose";
import { MONGO_URI } from "./envConfig.js";

const connectDB = async () => {
    await mongoose.connect(`${MONGO_URI}/storage-data`);
    console.log("Database connected successfully!");
}

export default connectDB;
