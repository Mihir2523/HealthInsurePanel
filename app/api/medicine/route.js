import { connectDB } from "@/db/connectDB";
import Medicine from "@/models/Patient.Medicine.models";
import Patient from "@/models/Patient.models";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req) {
  
  try {
    await connectDB();
    const data = await Medicine.find().populate("patient");
    return NextResponse.json({ payload: { patients: data } }, { status: 200 });
  } catch (e) {
    console.error("GET error:", e);
    return NextResponse.json({ error: "Error When Getting" }, { status: 500 });
  }
}

export async function POST(req) {
  
  try {
    await connectDB();
    const body = await req.json();
    const { lastTaken, days, medicine, patient } = body;

    if (!lastTaken || !days || !patient) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const p = await Patient.findById(patient);
    if (!p) {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 });
    }

    const nextDate = new Date(new Date(lastTaken).getTime() + days * 86400000);

    const newMed = await Medicine.create({
      lastTaken,
      days,
      medicine,
      patient,
      nextDate,
    });

    return NextResponse.json({
      message: "Medicine entry created",
      medicine: newMed,
    }, { status: 201 });
  } catch (e) {
    console.error("POST error:", e);
    return NextResponse.json({ error: "Error creating medicine entry" }, { status: 500 });
  }
}

export async function PUT(req) {
  
  try {
    await connectDB();
    const body = await req.json();
    const { id, lastTaken, days, medicine } = body;

    if (!id || !lastTaken || !days) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existing = await Medicine.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Medicine record not found" }, { status: 404 });
    }

    const nextDate = new Date(new Date(lastTaken).getTime() + days * 86400000);

    existing.lastTaken = lastTaken;
    existing.days = days;
    if (medicine) existing.medicine = medicine;
    existing.nextDate = nextDate;

    await existing.save();

    return NextResponse.json({
      message: "Medicine updated",
      medicine: existing,
    }, { status: 200 });
  } catch (e) {
    console.error("PUT error:", e);
    return NextResponse.json({ error: "Error updating medicine entry" }, { status: 500 });
  }
}
