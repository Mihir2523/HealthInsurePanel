import { connectDB } from "@/db/connectDB";
import Medicine from "@/models/Patient.Medicine.models";
import { NextRequest,NextResponse } from "next/server";
export async function GET(req,{params}){
    try{
        await connectDB();
        const id = params.id;
        const data = await Medicine.findById(id).populate('patient');
        return NextResponse.json({
            payload:{
                patients:data
            }
        },{
            status:201
        });
    }catch(e){
        console.error("error"+e);
        return NextResponse.json({
            error:"Error When Getting"
        },{
            status:400
        });
    }
}