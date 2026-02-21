import { getPatientById, updatePatient } from "@/lib/store"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const patientId = req.nextUrl.searchParams.get("id")
  if (!patientId) {
    return NextResponse.json({ error: "Patient ID required" }, { status: 400 })
  }

  const patient = getPatientById(patientId)
  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 })
  }

  return NextResponse.json({ patient })
}

export async function PUT(req: Request) {
  try {
    const data = await req.json()
    const { id, ...updates } = data

    if (!id) {
      return NextResponse.json({ error: "Patient ID required" }, { status: 400 })
    }

    const patient = updatePatient(id, updates)
    if (!patient) {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 })
    }

    return NextResponse.json({ patient })
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 })
  }
}
