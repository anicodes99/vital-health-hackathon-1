import { createMedicalRecord, getMedicalRecordsByPatient } from "@/lib/store"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const record = createMedicalRecord(data)
    return NextResponse.json({ record })
  } catch {
    return NextResponse.json({ error: "Failed to create medical record" }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const patientId = req.nextUrl.searchParams.get("patientId")
  if (!patientId) {
    return NextResponse.json({ error: "Patient ID required" }, { status: 400 })
  }

  const records = getMedicalRecordsByPatient(patientId)
  return NextResponse.json({ records })
}
