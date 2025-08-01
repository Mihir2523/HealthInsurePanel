import { connectDB } from "@/db/connectDB";
import Sessions from "@/models/Patient.Sessions.models";
import { NextRequest,NextResponse } from "next/server";
export async function GET(req,{params}){
    try{
        await connectDB();
        const id = params.id;
        const data = await Sessions.findById(id).populate('patient');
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