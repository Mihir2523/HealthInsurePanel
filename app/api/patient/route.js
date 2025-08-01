import { connectDB } from "@/db/connectDB";
import Patient from "@/models/Patient.models";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req) {

  try {
    await connectDB();
    const data = await Patient.find();
    return NextResponse.json({
      payload: {
        patients: data,
      },
    }, { status: 200 });
  } catch (e) {
    console.error("GET error:", e);
    return NextResponse.json({ error: "Error When Getting" }, { status: 500 });
  }
}

export async function POST(req) {
  
  try {
    await connectDB();
    const body = await req.json();
    const { pname, phone, page, address } = body;

    if (!pname || !phone || !page) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existing = await Patient.findOne({ phone });
    if (existing) {
      return NextResponse.json({ error: "Phone number already registered" }, { status: 409 });
    }

    const newPatient = await Patient.create({ pname, phone, page, address });
    return NextResponse.json({
      message: "Patient created successfully",
      patient: newPatient,
    }, { status: 201 });

  } catch (e) {
    console.error("POST error:", e);
    return NextResponse.json({ error: "Error creating patient" }, { status: 500 });
  }
}
