import { createAssessment } from "@/lib/store"
import { hospitals, healthAdvisors } from "@/lib/hospital-data"
import { analyzeSymptoms } from "@/lib/assessment-engine"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const {
      patientId,
      recordId,
      symptoms,
      symptomDescription,
      pastPrescriptions,
      bloodWork,
      reports,
    } = await req.json()

    // Run the local assessment engine
    const result = analyzeSymptoms(
      symptoms,
      symptomDescription,
      pastPrescriptions || "",
      bloodWork || "",
      reports || ""
    )

    // Find relevant hospitals based on specialties
    const relevantHospitals = hospitals
      .filter((h) =>
        h.specialties.some((s) =>
          result.relevantSpecialties.some(
            (rs: string) =>
              s.toLowerCase().includes(rs.toLowerCase()) ||
              rs.toLowerCase().includes(s.toLowerCase())
          )
        )
      )
      .slice(0, 5)

    // Pick relevant health advisors
    const relevantAdvisors = healthAdvisors.slice(0, 3)

    const assessment = createAssessment({
      patientId,
      recordId,
      disease: result.disease,
      intensity: result.intensity,
      description: result.description,
      solutions: result.solutions,
      precautions: result.precautions,
      diet: result.diet,
      healthAdvisors: relevantAdvisors,
      recommendedHospitals:
        relevantHospitals.length > 0 ? relevantHospitals : hospitals.slice(0, 3),
      isEscalated: result.isEscalated,
    })

    return NextResponse.json({ assessment })
  } catch (error) {
    console.error("Assessment error:", error)
    return NextResponse.json(
      { error: "Assessment failed. Please try again." },
      { status: 500 }
    )
  }
}
