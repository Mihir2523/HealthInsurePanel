import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    pname:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    page:{
        type:Number,
        require:true
    },
    address:{
        type:String
    }
},{
    timestamps:true
});

const Patient = mongoose.models.Patient || mongoose.model("Patient",patientSchema);
export default Patient;