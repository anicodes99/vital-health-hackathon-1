import { createFeedback, getFeedbacksByPatient } from "@/lib/store"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const feedback = createFeedback(data)
    return NextResponse.json({ feedback })
  } catch {
    return NextResponse.json({ error: "Failed to submit feedback" }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const patientId = req.nextUrl.searchParams.get("patientId")
  if (!patientId) {
    return NextResponse.json({ error: "Patient ID required" }, { status: 400 })
  }
  const feedbacks = getFeedbacksByPatient(patientId)
  return NextResponse.json({ feedbacks })
}
