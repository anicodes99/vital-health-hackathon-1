// In-memory store for the application (server-side)
// In production, this would be replaced with a proper database

import type {
  Patient,
  MedicalRecord,
  Assessment,
  Appointment,
  Admission,
  Prescription,
  Feedback,
} from "./types"

const patients: Map<string, Patient> = new Map()
const medicalRecords: Map<string, MedicalRecord> = new Map()
const assessments: Map<string, Assessment> = new Map()
const appointments: Map<string, Appointment> = new Map()
const admissions: Map<string, Admission> = new Map()
const prescriptions: Map<string, Prescription> = new Map()
const feedbacks: Map<string, Feedback> = new Map()

// Session mapping: phone -> patientId
const sessions: Map<string, string> = new Map()

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

// Patient operations
export function createPatient(data: Omit<Patient, "id" | "createdAt">): Patient {
  const patient: Patient = {
    ...data,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }
  patients.set(patient.id, patient)
  sessions.set(data.phone, patient.id)
  return patient
}

export function getPatientByPhone(phone: string): Patient | undefined {
  for (const patient of patients.values()) {
    if (patient.phone === phone) return patient
  }
  return undefined
}

export function getPatientById(id: string): Patient | undefined {
  return patients.get(id)
}

export function updatePatient(id: string, data: Partial<Patient>): Patient | undefined {
  const patient = patients.get(id)
  if (!patient) return undefined
  const updated = { ...patient, ...data }
  patients.set(id, updated)
  return updated
}

export function loginPatient(phone: string, name: string): { patient: Patient; isNew: boolean } {
  const existing = getPatientByPhone(phone)
  if (existing) {
    sessions.set(phone, existing.id)
    return { patient: existing, isNew: false }
  }
  const patient = createPatient({
    phone,
    name,
    email: "",
    address: "",
    nextOfKin: "",
    nextOfKinPhone: "",
    relativesPhones: [],
    locationPermission: false,
  })
  return { patient, isNew: true }
}

// Medical Record operations
export function createMedicalRecord(data: Omit<MedicalRecord, "id" | "createdAt">): MedicalRecord {
  const record: MedicalRecord = {
    ...data,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }
  medicalRecords.set(record.id, record)
  return record
}

export function getMedicalRecordsByPatient(patientId: string): MedicalRecord[] {
  return Array.from(medicalRecords.values()).filter((r) => r.patientId === patientId)
}

// Assessment operations
export function createAssessment(data: Omit<Assessment, "id" | "createdAt">): Assessment {
  const assessment: Assessment = {
    ...data,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }
  assessments.set(assessment.id, assessment)
  return assessment
}

export function getAssessmentsByPatient(patientId: string): Assessment[] {
  return Array.from(assessments.values()).filter((a) => a.patientId === patientId)
}

export function getAssessmentById(id: string): Assessment | undefined {
  return assessments.get(id)
}

// Appointment operations
export function createAppointment(data: Omit<Appointment, "id" | "createdAt">): Appointment {
  const appointment: Appointment = {
    ...data,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }
  appointments.set(appointment.id, appointment)
  return appointment
}

export function getAppointmentsByPatient(patientId: string): Appointment[] {
  return Array.from(appointments.values()).filter((a) => a.patientId === patientId)
}

export function updateAppointment(id: string, data: Partial<Appointment>): Appointment | undefined {
  const appointment = appointments.get(id)
  if (!appointment) return undefined
  const updated = { ...appointment, ...data }
  appointments.set(id, updated)
  return updated
}

// Admission operations
export function createAdmission(data: Omit<Admission, "id" | "createdAt">): Admission {
  const admission: Admission = {
    ...data,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }
  admissions.set(admission.id, admission)
  return admission
}

export function getAdmissionsByPatient(patientId: string): Admission[] {
  return Array.from(admissions.values()).filter((a) => a.patientId === patientId)
}

export function updateAdmission(id: string, data: Partial<Admission>): Admission | undefined {
  const admission = admissions.get(id)
  if (!admission) return undefined
  const updated = { ...admission, ...data }
  admissions.set(id, updated)
  return updated
}

// Prescription operations
export function createPrescription(data: Omit<Prescription, "id" | "createdAt">): Prescription {
  const prescription: Prescription = {
    ...data,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }
  prescriptions.set(prescription.id, prescription)
  return prescription
}

export function getPrescriptionsByPatient(patientId: string): Prescription[] {
  return Array.from(prescriptions.values()).filter((p) => p.patientId === patientId)
}

// Feedback operations
export function createFeedback(data: Omit<Feedback, "id" | "createdAt">): Feedback {
  const feedback: Feedback = {
    ...data,
    id: generateId(),
    createdAt: new Date().toISOString(),
  }
  feedbacks.set(feedback.id, feedback)
  return feedback
}

export function getFeedbacksByPatient(patientId: string): Feedback[] {
  return Array.from(feedbacks.values()).filter((f) => f.patientId === patientId)
}
