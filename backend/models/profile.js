import mongoose from "mongoose";

const profileschema = new mongoose.Schema(
    {
        email : String,
        profilename : String
    }
)

export const profile = new mongoose.model("profile",profileschema)