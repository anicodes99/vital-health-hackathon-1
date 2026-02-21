export interface Patient {
  id: string
  phone: string
  name: string
  email: string
  address: string
  nextOfKin: string
  nextOfKinPhone: string
  relativesPhones: string[]
  locationPermission: boolean
  createdAt: string
}

export interface MedicalRecord {
  id: string
  patientId: string
  symptoms: string[]
  symptomDescription: string
  pastPrescriptions: string
  bloodWork: string
  reports: string
  createdAt: string
}

export interface Assessment {
  id: string
  patientId: string
  recordId: string
  disease: string
  intensity: "mild" | "moderate" | "severe" | "critical"
  description: string
  solutions: string[]
  precautions: string[]
  diet: string[]
  healthAdvisors: HealthAdvisor[]
  recommendedHospitals: Hospital[]
  isEscalated: boolean
  createdAt: string
}

export interface Hospital {
  id: string
  name: string
  city: string
  area: string
  address: string
  phone: string
  emergencyPhone: string
  specialties: string[]
  doctors: Doctor[]
  bedsAvailable: number
  rating: number
}

export interface Doctor {
  id: string
  name: string
  specialty: string
  phone: string
  hospitalId: string
  availableSlots: string[]
}

export interface HealthAdvisor {
  id: string
  name: string
  specialty: string
  phone: string
  email: string
}

export interface Appointment {
  id: string
  patientId: string
  hospitalId: string
  doctorId: string
  date: string
  time: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  notes: string
  createdAt: string
}

export interface Admission {
  id: string
  patientId: string
  hospitalId: string
  assessmentId: string
  status: "requested" | "approved" | "admitted" | "discharged"
  admissionDate: string
  dischargeDate: string | null
  createdAt: string
}

export interface Prescription {
  id: string
  patientId: string
  doctorId: string
  hospitalId: string
  medicines: Medicine[]
  notes: string
  createdAt: string
}

export interface Medicine {
  name: string
  dosage: string
  frequency: string
  duration: string
}

export interface Feedback {
  id: string
  patientId: string
  assessmentId: string
  hospitalId: string | null
  rating: number
  comment: string
  serviceRating: number
  assessmentAccuracy: number
  createdAt: string
}

export interface DashboardData {
  patient: Patient
  assessments: Assessment[]
  appointments: Appointment[]
  admissions: Admission[]
  prescriptions: Prescription[]
  feedback: Feedback[]
}
