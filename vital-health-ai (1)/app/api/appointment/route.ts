import { createAppointment, getAppointmentsByPatient } from "@/lib/store"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const appointment = createAppointment({
      ...data,
      status: "pending",
    })
    return NextResponse.json({ appointment })
  } catch {
    return NextResponse.json({ error: "Failed to create appointment" }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const patientId = req.nextUrl.searchParams.get("patientId")
  if (!patientId) {
    return NextResponse.json({ error: "Patient ID required" }, { status: 400 })
  }
  const appointments = getAppointmentsByPatient(patientId)
  return NextResponse.json({ appointments })
}
