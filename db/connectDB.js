import mongoose from "mongoose";

export async function connectDB(){
    if(mongoose.connections[0].readyState)return;
    try{   
        const conn =  await mongoose.connect(process.env.MONGO_URI);
        
    }catch(e){
        console.error("Error Connecting The Database"+e);
        process.exit(0);
    }
}