import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    username: {
        type: String,
        trim: true,
        unique: true,
        lowercase: true,
        required: true
    }
});

const user = mongoose.model("User", userSchema);
export default user;
