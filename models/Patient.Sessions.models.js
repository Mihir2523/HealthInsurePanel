import mongoose, { mongo } from "mongoose";

const schem = new mongoose.Schema({
    lastTaken:{
        type:Date,
        required:true
    },
    days:{
        type:Number,
        required:true
    },
    nextDate:{
        type:Date
    },
    sessionName:{
        type:String
    },
    patient:{
        type:mongoose.Types.ObjectId,
        ref:'Patient'
    }
},{timestamps:true});

const Sessions = mongoose.models.Sessions || mongoose.model("Sessions",schem);
export default Sessions;