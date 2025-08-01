import mongoose from "mongoose";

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
    medicine:{
        type:[String]
    },
        patient:{
            type:mongoose.Types.ObjectId,
            ref:'Patient'
        }
},{timestamps:true});


const Medicine = mongoose.models.Medicine || mongoose.model("Medicine",schem);
export default Medicine;