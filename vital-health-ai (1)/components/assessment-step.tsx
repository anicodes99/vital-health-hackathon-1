"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AlertTriangle,
  Brain,
  ShieldCheck,
  Salad,
  Pill,
  Phone,
  Building2,
  Star,
  MapPin,
  Calendar,
  LayoutDashboard,
  UserCheck,
} from "lucide-react"
import { toast } from "sonner"
import type { Hospital, Doctor } from "@/lib/types"

function IntensityBadge({ intensity }: { intensity: string }) {
  const colors: Record<string, string> = {
    mild: "bg-emerald-100 text-emerald-800",
    moderate: "bg-amber-100 text-amber-800",
    severe: "bg-orange-100 text-orange-800",
    critical: "bg-red-100 text-red-800",
  }
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${colors[intensity] || colors.mild}`}>
      {intensity.charAt(0).toUpperCase() + intensity.slice(1)}
    </span>
  )
}

export function AssessmentStep() {
  const { patient, currentAssessment, setStep } = useApp()
  const [bookingHospital, setBookingHospital] = useState<Hospital | null>(null)
  const [bookingDoctor, setBookingDoctor] = useState<Doctor | null>(null)
  const [bookingDate, setBookingDate] = useState("")
  const [bookingTime, setBookingTime] = useState("")
  const [bookingLoading, setBookingLoading] = useState(false)
  const [admissionLoading, setAdmissionLoading] = useState<string | null>(null)

  if (!currentAssessment) {
    return (
      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center">
        <p className="text-muted-foreground">No assessment available. Please complete the symptom form first.</p>
      </div>
    )
  }

  async function bookAppointment() {
    if (!bookingDoctor || !bookingDate || !bookingTime) {
      toast.error("Please select a doctor, date, and time")
      return
    }
    setBookingLoading(true)
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: patient?.id,
          hospitalId: bookingHospital?.id,
          doctorId: bookingDoctor.id,
          date: bookingDate,
          time: bookingTime,
          notes: `Assessment: ${currentAssessment?.disease}`,
        }),
      })
      const data = await res.json()
      if (data.error) {
        toast.error(data.error)
      } else {
        toast.success(`Appointment booked with ${bookingDoctor.name}`)
        setBookingHospital(null)
        setBookingDoctor(null)
        setBookingDate("")
        setBookingTime("")
      }
    } catch {
      toast.error("Failed to book appointment")
    } finally {
      setBookingLoading(false)
    }
  }

  async function requestAdmission(hospital: Hospital) {
    setAdmissionLoading(hospital.id)
    try {
      const res = await fetch("/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: patient?.id,
          hospitalId: hospital.id,
          assessmentId: currentAssessment?.id,
          admissionDate: new Date().toISOString(),
        }),
      })
      const data = await res.json()
      if (data.error) {
        toast.error(data.error)
      } else {
        toast.success(`Admission request sent to ${hospital.name}`)
      }
    } catch {
      toast.error("Failed to request admission")
    } finally {
      setAdmissionLoading(null)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      {/* Progress indicator */}
      <div className="mb-8 flex gap-2">
        <div className="h-1.5 flex-1 rounded-full bg-primary" />
        <div className="h-1.5 flex-1 rounded-full bg-primary" />
        <div className="h-1.5 flex-1 rounded-full bg-primary" />
        <div className="h-1.5 flex-1 rounded-full bg-primary" />
      </div>

      {/* Assessment Header */}
      <Card className="mb-6 border-border shadow-lg">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl text-card-foreground">AI Health Assessment</CardTitle>
                <CardDescription>Based on your symptoms and medical history</CardDescription>
              </div>
            </div>
            <IntensityBadge intensity={currentAssessment.intensity} />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {currentAssessment.isEscalated && (
            <div className="flex items-center gap-3 rounded-lg border border-destructive/30 bg-red-50 p-4 text-red-800">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">Escalated Case - Immediate Attention Required</p>
                <p className="text-sm">
                  Based on the analysis, we recommend visiting a hospital as soon as possible. Contact details are provided below.
                </p>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-lg font-semibold text-card-foreground">{currentAssessment.disease}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{currentAssessment.description}</p>
          </div>

          <p className="text-xs text-muted-foreground">
            This is a preliminary AI-generated assessment. Always consult a qualified medical professional for confirmation and treatment.
          </p>
        </CardContent>
      </Card>

      {/* Solutions, Precautions, Diet */}
      <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-card-foreground">
              <Pill className="h-4 w-4 text-primary" />
              Solutions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2">
              {currentAssessment.solutions.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {s}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-card-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Precautions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2">
              {currentAssessment.precautions.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  {p}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base text-card-foreground">
              <Salad className="h-4 w-4 text-primary" />
              Diet Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2">
              {currentAssessment.diet.map((d, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  {d}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Health Advisors */}
      <Card className="mb-6 border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base text-card-foreground">
            <UserCheck className="h-4 w-4 text-primary" />
            Health Advisors
          </CardTitle>
          <CardDescription>Speak with a certified health advisor for guidance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {currentAssessment.healthAdvisors.map((advisor) => (
              <div
                key={advisor.id}
                className="flex flex-col gap-2 rounded-lg border border-border p-4"
              >
                <p className="font-medium text-card-foreground">{advisor.name}</p>
                <p className="text-xs text-muted-foreground">{advisor.specialty}</p>
                <Separator />
                <div className="flex flex-col gap-1">
                  <a
                    href={`tel:${advisor.phone}`}
                    className="flex items-center gap-1.5 text-sm text-primary hover:underline"
                  >
                    <Phone className="h-3 w-3" /> {advisor.phone}
                  </a>
                  <p className="text-xs text-muted-foreground">{advisor.email}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommended Hospitals */}
      <Card className="mb-6 border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base text-card-foreground">
            <Building2 className="h-4 w-4 text-primary" />
            Recommended Hospitals
          </CardTitle>
          <CardDescription>
            {currentAssessment.isEscalated
              ? "We strongly recommend visiting one of these hospitals immediately"
              : "Hospitals that can treat your condition"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            {currentAssessment.recommendedHospitals.map((hospital) => (
              <div
                key={hospital.id}
                className="flex flex-col gap-3 rounded-lg border border-border p-4 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-card-foreground">{hospital.name}</h4>
                    <div className="flex items-center gap-0.5 text-xs text-amber-600">
                      <Star className="h-3 w-3 fill-current" /> {hospital.rating}
                    </div>
                  </div>
                  <p className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {hospital.address}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {hospital.specialties.slice(0, 4).map((s) => (
                      <Badge key={s} variant="secondary" className="text-xs">
                        {s}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-2 flex flex-col gap-1 text-sm">
                    <a href={`tel:${hospital.phone}`} className="flex items-center gap-1 text-primary hover:underline">
                      <Phone className="h-3 w-3" /> {hospital.phone}
                    </a>
                    <a href={`tel:${hospital.emergencyPhone}`} className="flex items-center gap-1 text-destructive hover:underline">
                      <Phone className="h-3 w-3" /> Emergency: {hospital.emergencyPhone}
                    </a>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Beds Available: {hospital.bedsAvailable}
                  </p>
                </div>

                <div className="flex gap-2 sm:flex-col">
                  {/* Book Appointment Dialog */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1.5"
                        onClick={() => {
                          setBookingHospital(hospital)
                          setBookingDoctor(null)
                        }}
                      >
                        <Calendar className="h-3.5 w-3.5" /> Book
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="text-card-foreground">Book Appointment</DialogTitle>
                        <DialogDescription>{hospital.name}</DialogDescription>
                      </DialogHeader>
                      <div className="flex flex-col gap-4 pt-2">
                        <div className="flex flex-col gap-2">
                          <Label className="text-card-foreground">Select Doctor</Label>
                          <Select
                            onValueChange={(val) => {
                              const doc = hospital.doctors.find((d) => d.id === val)
                              setBookingDoctor(doc || null)
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Choose a doctor" />
                            </SelectTrigger>
                            <SelectContent>
                              {hospital.doctors.map((doc) => (
                                <SelectItem key={doc.id} value={doc.id}>
                                  {doc.name} - {doc.specialty}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {bookingDoctor && (
                          <>
                            <div className="rounded-lg bg-muted p-3">
                              <p className="text-sm font-medium text-card-foreground">{bookingDoctor.name}</p>
                              <p className="text-xs text-muted-foreground">{bookingDoctor.specialty}</p>
                              <p className="mt-1 text-xs text-primary">
                                <Phone className="mr-1 inline h-3 w-3" />
                                {bookingDoctor.phone}
                              </p>
                            </div>

                            <div className="flex flex-col gap-2">
                              <Label className="text-card-foreground">Date</Label>
                              <Input
                                type="date"
                                value={bookingDate}
                                onChange={(e) => setBookingDate(e.target.value)}
                                min={new Date().toISOString().split("T")[0]}
                              />
                            </div>

                            <div className="flex flex-col gap-2">
                              <Label className="text-card-foreground">Time Slot</Label>
                              <Select onValueChange={setBookingTime}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose a time" />
                                </SelectTrigger>
                                <SelectContent>
                                  {bookingDoctor.availableSlots.map((slot) => (
                                    <SelectItem key={slot} value={slot}>
                                      {slot}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </>
                        )}

                        <Button onClick={bookAppointment} disabled={bookingLoading} className="gap-2">
                          {bookingLoading ? "Booking..." : "Confirm Appointment"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Request Admission */}
                  {currentAssessment.isEscalated && (
                    <Button
                      size="sm"
                      className="gap-1.5"
                      onClick={() => requestAdmission(hospital)}
                      disabled={admissionLoading === hospital.id}
                    >
                      <Building2 className="h-3.5 w-3.5" />
                      {admissionLoading === hospital.id ? "Requesting..." : "Get Admitted"}
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Doctors Contact */}
      <Card className="mb-6 border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base text-card-foreground">
            <Phone className="h-4 w-4 text-primary" />
            Doctors Directory
          </CardTitle>
          <CardDescription>Contact doctors directly for consultation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {currentAssessment.recommendedHospitals
              .flatMap((h) => h.doctors.map((d) => ({ ...d, hospitalName: h.name })))
              .map((doc) => (
                <div key={doc.id} className="flex flex-col gap-1 rounded-lg border border-border p-3">
                  <p className="font-medium text-card-foreground">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">{doc.specialty}</p>
                  <p className="text-xs text-muted-foreground">{doc.hospitalName}</p>
                  <a href={`tel:${doc.phone}`} className="mt-1 flex items-center gap-1 text-sm text-primary hover:underline">
                    <Phone className="h-3 w-3" /> {doc.phone}
                  </a>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button onClick={() => setStep("dashboard")} className="gap-2" size="lg">
          <LayoutDashboard className="h-4 w-4" /> Go to Dashboard
        </Button>
        <Button variant="outline" onClick={() => setStep("symptoms")} size="lg">
          New Assessment
        </Button>
      </div>
    </div>
  )
}
