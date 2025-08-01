import { connectDB } from "@/db/connectDB";
import Sessions from "@/models/Patient.Sessions.models";
import Patient from "@/models/Patient.models";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req) {

  try {
    await connectDB();
    const data = await Sessions.find().populate("patient");
    return NextResponse.json({
      payload: {
        patients: data,
      },
    }, { status: 200 });
  } catch (e) {
    console.error("GET error:", e);
    return NextResponse.json({
      error: "Error When Getting",
    }, { status: 500 });
  }
}

export async function POST(req) {
  
  try {
    await connectDB();
    const body = await req.json();
    const { lastTaken, days, sessionName, patient } = body;

    if (!lastTaken || !days || !patient) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const p = await Patient.findById(patient);
    if (!p) {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 });
    }

    const nextDate = new Date(new Date(lastTaken).getTime() + days * 24 * 60 * 60 * 1000);

    const session = await Sessions.create({
      lastTaken,
      days,
      sessionName,
      patient,
      nextDate,
    });

    return NextResponse.json({
      message: "Session created successfully",
      session,
    }, { status: 201 });

  } catch (e) {
    console.error("POST error:", e);
    return NextResponse.json({ error: "Error creating session" }, { status: 500 });
  }
}

export async function PUT(req) {
  
  try {
    await connectDB();
    const body = await req.json();
    const { id, lastTaken, days } = body;

    if (!id || !lastTaken || !days) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const session = await Sessions.findById(id);
    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    const nextDate = new Date(new Date(lastTaken).getTime() + days * 24 * 60 * 60 * 1000);

    session.lastTaken = lastTaken;
    session.days = days;
    session.nextDate = nextDate;
    await session.save();

    return NextResponse.json({
      message: "Session updated successfully",
      session,
    }, { status: 200 });

  } catch (e) {
    console.error("PUT error:", e);
    return NextResponse.json({ error: "Error updating session" }, { status: 500 });
  }
}
