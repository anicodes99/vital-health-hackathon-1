import { createAdmission, getAdmissionsByPatient, updateAdmission } from "@/lib/store"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const admission = createAdmission({
      ...data,
      status: "requested",
      dischargeDate: null,
    })
    return NextResponse.json({ admission })
  } catch {
    return NextResponse.json({ error: "Failed to create admission request" }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const patientId = req.nextUrl.searchParams.get("patientId")
  if (!patientId) {
    return NextResponse.json({ error: "Patient ID required" }, { status: 400 })
  }
  const admissions = getAdmissionsByPatient(patientId)
  return NextResponse.json({ admissions })
}

export async function PUT(req: Request) {
  try {
    const { id, ...updates } = await req.json()
    if (!id) {
      return NextResponse.json({ error: "Admission ID required" }, { status: 400 })
    }
    const admission = updateAdmission(id, updates)
    if (!admission) {
      return NextResponse.json({ error: "Admission not found" }, { status: 404 })
    }
    return NextResponse.json({ admission })
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 })
  }
}
