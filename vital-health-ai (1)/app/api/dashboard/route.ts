import {
  getPatientById,
  getAssessmentsByPatient,
  getAppointmentsByPatient,
  getAdmissionsByPatient,
  getPrescriptionsByPatient,
  getFeedbacksByPatient,
} from "@/lib/store"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const patientId = req.nextUrl.searchParams.get("patientId")
  if (!patientId) {
    return NextResponse.json({ error: "Patient ID required" }, { status: 400 })
  }

  const patient = getPatientById(patientId)
  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 })
  }

  const assessments = getAssessmentsByPatient(patientId)
  const appointments = getAppointmentsByPatient(patientId)
  const admissions = getAdmissionsByPatient(patientId)
  const prescriptions = getPrescriptionsByPatient(patientId)
  const feedback = getFeedbacksByPatient(patientId)

  return NextResponse.json({
    patient,
    assessments,
    appointments,
    admissions,
    prescriptions,
    feedback,
  })
}
