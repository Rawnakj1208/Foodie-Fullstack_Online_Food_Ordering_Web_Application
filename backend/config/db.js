import mongoose from "mongoose";

export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://rawnakjahan1209:2000613@cluster0.9ssm4zf.mongodb.net/foodie').then(()=>console.log("DB Connected"));
}