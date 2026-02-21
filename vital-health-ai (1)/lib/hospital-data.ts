import type { Hospital, HealthAdvisor } from "./types"

export const hospitals: Hospital[] = [
  // Bhubaneswar Hospitals
  {
    id: "h1",
    name: "AIIMS Bhubaneswar",
    city: "Bhubaneswar",
    area: "Sijua",
    address: "Sijua, Patrapada, Bhubaneswar, Odisha 751019",
    phone: "0674-2476001",
    emergencyPhone: "0674-2476222",
    specialties: ["Cardiology", "Neurology", "Orthopedics", "Oncology", "General Medicine", "Pediatrics", "Surgery"],
    doctors: [
      { id: "d1", name: "Dr. Rajesh Kumar Sahoo", specialty: "Cardiology", phone: "9437012345", hospitalId: "h1", availableSlots: ["10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM"] },
      { id: "d2", name: "Dr. Priya Mohanty", specialty: "Neurology", phone: "9437012346", hospitalId: "h1", availableSlots: ["9:00 AM", "10:30 AM", "1:00 PM", "4:00 PM"] },
      { id: "d3", name: "Dr. Sanjay Panda", specialty: "Orthopedics", phone: "9437012347", hospitalId: "h1", availableSlots: ["10:00 AM", "12:00 PM", "3:00 PM"] },
    ],
    bedsAvailable: 45,
    rating: 4.7,
  },
  {
    id: "h2",
    name: "KIMS Hospital",
    city: "Bhubaneswar",
    area: "KIIT Road",
    address: "KIIT Road, Patia, Bhubaneswar, Odisha 751024",
    phone: "0674-6654321",
    emergencyPhone: "0674-6654000",
    specialties: ["Cardiology", "Gastroenterology", "Nephrology", "Pulmonology", "General Surgery"],
    doctors: [
      { id: "d4", name: "Dr. Amita Das", specialty: "Cardiology", phone: "9438023456", hospitalId: "h2", availableSlots: ["9:00 AM", "11:00 AM", "2:00 PM"] },
      { id: "d5", name: "Dr. Bikram Nayak", specialty: "Gastroenterology", phone: "9438023457", hospitalId: "h2", availableSlots: ["10:00 AM", "1:00 PM", "4:00 PM"] },
      { id: "d6", name: "Dr. Sunita Rath", specialty: "Nephrology", phone: "9438023458", hospitalId: "h2", availableSlots: ["9:30 AM", "12:00 PM", "3:30 PM"] },
    ],
    bedsAvailable: 32,
    rating: 4.5,
  },
  {
    id: "h3",
    name: "SUM Hospital",
    city: "Bhubaneswar",
    area: "Ghatikia",
    address: "K8, Kalinga Nagar, Ghatikia, Bhubaneswar, Odisha 751003",
    phone: "0674-2386281",
    emergencyPhone: "0674-2386200",
    specialties: ["Oncology", "Dermatology", "ENT", "Ophthalmology", "General Medicine"],
    doctors: [
      { id: "d7", name: "Dr. Manish Swain", specialty: "Oncology", phone: "9439034567", hospitalId: "h3", availableSlots: ["10:00 AM", "11:30 AM", "3:00 PM"] },
      { id: "d8", name: "Dr. Lipsa Mishra", specialty: "Dermatology", phone: "9439034568", hospitalId: "h3", availableSlots: ["9:00 AM", "12:00 PM", "4:00 PM"] },
    ],
    bedsAvailable: 28,
    rating: 4.3,
  },
  {
    id: "h4",
    name: "Apollo Hospital",
    city: "Bhubaneswar",
    area: "Sainik School Road",
    address: "Plot No. 251, Sainik School Road, Unit-15, Bhubaneswar, Odisha 751005",
    phone: "0674-6661066",
    emergencyPhone: "0674-6661000",
    specialties: ["Cardiology", "Neurosurgery", "Urology", "Pulmonology", "Emergency Medicine"],
    doctors: [
      { id: "d9", name: "Dr. Ashok Mahapatra", specialty: "Neurosurgery", phone: "9440045678", hospitalId: "h4", availableSlots: ["10:00 AM", "2:00 PM"] },
      { id: "d10", name: "Dr. Pallavi Behera", specialty: "Pulmonology", phone: "9440045679", hospitalId: "h4", availableSlots: ["9:00 AM", "11:00 AM", "3:00 PM", "5:00 PM"] },
    ],
    bedsAvailable: 38,
    rating: 4.6,
  },
  // Cuttack Hospitals
  {
    id: "h5",
    name: "SCB Medical College & Hospital",
    city: "Cuttack",
    area: "Mangalabag",
    address: "Mangalabag, Cuttack, Odisha 753007",
    phone: "0671-2414080",
    emergencyPhone: "0671-2414100",
    specialties: ["General Medicine", "Surgery", "Orthopedics", "Pediatrics", "Gynecology", "Emergency Medicine"],
    doctors: [
      { id: "d11", name: "Dr. Tapan Dash", specialty: "General Medicine", phone: "9337056789", hospitalId: "h5", availableSlots: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM"] },
      { id: "d12", name: "Dr. Manas Ranjan Patel", specialty: "Surgery", phone: "9337056790", hospitalId: "h5", availableSlots: ["10:00 AM", "1:00 PM", "4:00 PM"] },
      { id: "d13", name: "Dr. Bijaya Laxmi Sarangi", specialty: "Gynecology", phone: "9337056791", hospitalId: "h5", availableSlots: ["9:30 AM", "12:00 PM", "3:00 PM"] },
    ],
    bedsAvailable: 55,
    rating: 4.2,
  },
  {
    id: "h6",
    name: "Ashwini Hospital",
    city: "Cuttack",
    area: "Sector 1",
    address: "Sector 1, CDA, Cuttack, Odisha 753014",
    phone: "0671-2365738",
    emergencyPhone: "0671-2365700",
    specialties: ["Cardiology", "Orthopedics", "Neurology", "Gastroenterology"],
    doctors: [
      { id: "d14", name: "Dr. Subrat Jena", specialty: "Cardiology", phone: "9338067890", hospitalId: "h6", availableSlots: ["10:00 AM", "12:00 PM", "3:00 PM"] },
      { id: "d15", name: "Dr. Sarita Mohanty", specialty: "Orthopedics", phone: "9338067891", hospitalId: "h6", availableSlots: ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"] },
    ],
    bedsAvailable: 22,
    rating: 4.4,
  },
  {
    id: "h7",
    name: "Acharya Harihar Regional Cancer Centre",
    city: "Cuttack",
    area: "Mangalabag",
    address: "Mangalabag, Cuttack, Odisha 753007",
    phone: "0671-2510078",
    emergencyPhone: "0671-2510100",
    specialties: ["Oncology", "Radiation Therapy", "Surgical Oncology", "Palliative Care"],
    doctors: [
      { id: "d16", name: "Dr. Lalatendu Sarangi", specialty: "Oncology", phone: "9339078901", hospitalId: "h7", availableSlots: ["10:00 AM", "11:00 AM", "2:00 PM"] },
      { id: "d17", name: "Dr. Nibedita Pradhan", specialty: "Radiation Therapy", phone: "9339078902", hospitalId: "h7", availableSlots: ["9:00 AM", "1:00 PM", "3:00 PM"] },
    ],
    bedsAvailable: 18,
    rating: 4.3,
  },
  // Rourkela Hospitals
  {
    id: "h8",
    name: "Ispat General Hospital",
    city: "Rourkela",
    area: "Sector 19",
    address: "Sector 19, Rourkela, Odisha 769005",
    phone: "0661-2510511",
    emergencyPhone: "0661-2510500",
    specialties: ["General Medicine", "Surgery", "Orthopedics", "Pediatrics", "Cardiology"],
    doctors: [
      { id: "d18", name: "Dr. Pradeep Toppo", specialty: "General Medicine", phone: "9040089012", hospitalId: "h8", availableSlots: ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"] },
      { id: "d19", name: "Dr. Anupama Lakra", specialty: "Pediatrics", phone: "9040089013", hospitalId: "h8", availableSlots: ["10:00 AM", "12:00 PM", "3:00 PM"] },
      { id: "d20", name: "Dr. Ramesh Ekka", specialty: "Cardiology", phone: "9040089014", hospitalId: "h8", availableSlots: ["9:30 AM", "1:00 PM"] },
    ],
    bedsAvailable: 40,
    rating: 4.1,
  },
  {
    id: "h9",
    name: "Hi-Tech Medical College & Hospital",
    city: "Rourkela",
    area: "Panposh",
    address: "Panposh Road, Rourkela, Odisha 769004",
    phone: "0661-2642222",
    emergencyPhone: "0661-2642000",
    specialties: ["General Medicine", "Dermatology", "ENT", "Ophthalmology", "General Surgery"],
    doctors: [
      { id: "d21", name: "Dr. Manoj Pattnaik", specialty: "General Surgery", phone: "9041090123", hospitalId: "h9", availableSlots: ["10:00 AM", "11:00 AM", "3:00 PM"] },
      { id: "d22", name: "Dr. Smita Minz", specialty: "Dermatology", phone: "9041090124", hospitalId: "h9", availableSlots: ["9:00 AM", "12:00 PM", "4:00 PM"] },
    ],
    bedsAvailable: 25,
    rating: 4.0,
  },
  {
    id: "h10",
    name: "Rourkela Government Hospital",
    city: "Rourkela",
    area: "Civil Township",
    address: "Civil Township, Rourkela, Odisha 769004",
    phone: "0661-2500287",
    emergencyPhone: "0661-2500200",
    specialties: ["General Medicine", "Surgery", "Gynecology", "Emergency Medicine", "Pediatrics"],
    doctors: [
      { id: "d23", name: "Dr. Surya Narayan Sahu", specialty: "General Medicine", phone: "9042001234", hospitalId: "h10", availableSlots: ["9:00 AM", "10:00 AM", "2:00 PM", "3:00 PM"] },
      { id: "d24", name: "Dr. Priyanka Naik", specialty: "Gynecology", phone: "9042001235", hospitalId: "h10", availableSlots: ["10:00 AM", "1:00 PM", "4:00 PM"] },
    ],
    bedsAvailable: 35,
    rating: 3.9,
  },
]

export const healthAdvisors: HealthAdvisor[] = [
  { id: "ha1", name: "Dr. Siddharth Mohanty", specialty: "General Health & Wellness", phone: "9437100001", email: "siddharth.wellness@vitalhealth.in" },
  { id: "ha2", name: "Dr. Ananya Patnaik", specialty: "Nutrition & Dietetics", phone: "9437100002", email: "ananya.nutrition@vitalhealth.in" },
  { id: "ha3", name: "Dr. Ravi Shankar Jena", specialty: "Mental Health & Psychology", phone: "9437100003", email: "ravi.mental@vitalhealth.in" },
  { id: "ha4", name: "Dr. Meera Behera", specialty: "Preventive Medicine", phone: "9437100004", email: "meera.preventive@vitalhealth.in" },
  { id: "ha5", name: "Dr. Kumar Mohapatra", specialty: "Physiotherapy & Rehabilitation", phone: "9437100005", email: "kumar.physio@vitalhealth.in" },
]

export function getHospitalsByCity(city: string): Hospital[] {
  return hospitals.filter((h) => h.city.toLowerCase() === city.toLowerCase())
}

export function getHospitalsBySpecialty(specialty: string): Hospital[] {
  return hospitals.filter((h) =>
    h.specialties.some((s) => s.toLowerCase().includes(specialty.toLowerCase()))
  )
}

export function getDoctorsByHospital(hospitalId: string) {
  const hospital = hospitals.find((h) => h.id === hospitalId)
  return hospital?.doctors ?? []
}

export function getHospitalById(id: string) {
  return hospitals.find((h) => h.id === id)
}

export function getDoctorById(doctorId: string) {
  for (const hospital of hospitals) {
    const doctor = hospital.doctors.find((d) => d.id === doctorId)
    if (doctor) return doctor
  }
  return null
}
