"use client"

import { useEffect, useState, useCallback } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

import {
  Activity,
  Brain,
  Building2,
  Calendar,
  FileText,
  Pill,
  Star,
  Stethoscope,
  Clock,
  ChevronRight,
  MessageSquare,
  User,
  Heart,
  MapPin,
  Phone,
} from "lucide-react"
import { toast } from "sonner"
import type { Assessment, Appointment, Admission, Prescription, Feedback } from "@/lib/types"

interface ActivityItem {
  id: string
  type: "assessment" | "appointment" | "admission" | "feedback"
  title: string
  description: string
  date: string
  icon: React.ReactNode
  badgeColor: string
}

export function DashboardStep() {
  const { patient, setStep, setCurrentAssessment, dashboardKey } = useApp()
  const [assessments, setAssessments] = useState<Assessment[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [admissions, setAdmissions] = useState<Admission[]>([])
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([])
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([])
  const [loading, setLoading] = useState(true)

  // Feedback form
  const [feedbackAssessmentId, setFeedbackAssessmentId] = useState("")
  const [feedbackRating, setFeedbackRating] = useState(0)
  const [feedbackComment, setFeedbackComment] = useState("")
  const [feedbackService, setFeedbackService] = useState(0)
  const [feedbackAccuracy, setFeedbackAccuracy] = useState(0)
  const [submittingFeedback, setSubmittingFeedback] = useState(false)

  const fetchDashboard = useCallback(async () => {
    if (!patient?.id) return
    setLoading(true)
    try {
      const res = await fetch(`/api/dashboard?patientId=${patient.id}`)
      const data = await res.json()
      setAssessments(data.assessments || [])
      setAppointments(data.appointments || [])
      setAdmissions(data.admissions || [])
      setPrescriptions(data.prescriptions || [])
      setFeedbacks(data.feedback || [])
    } catch {
      toast.error("Failed to load dashboard data")
    } finally {
      setLoading(false)
    }
  }, [patient?.id])

  // Re-fetch every time dashboardKey changes (on every navigation to dashboard)
  useEffect(() => {
    fetchDashboard()
  }, [fetchDashboard, dashboardKey])

  // Build activity timeline from all data sources
  const activityTimeline: ActivityItem[] = [
    ...assessments.map((a) => ({
      id: `assess-${a.id}`,
      type: "assessment" as const,
      title: `Assessment: ${a.disease}`,
      description: `Severity: ${a.intensity.charAt(0).toUpperCase() + a.intensity.slice(1)}${a.isEscalated ? " - Escalated" : ""}`,
      date: a.createdAt,
      icon: <Brain className="h-4 w-4" />,
      badgeColor: a.intensity === "critical" ? "bg-red-100 text-red-800" : a.intensity === "severe" ? "bg-orange-100 text-orange-800" : a.intensity === "moderate" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800",
    })),
    ...appointments.map((apt) => ({
      id: `apt-${apt.id}`,
      type: "appointment" as const,
      title: `Appointment Booked`,
      description: `${new Date(apt.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} at ${apt.time} - ${apt.notes || "General consultation"}`,
      date: apt.createdAt,
      icon: <Calendar className="h-4 w-4" />,
      badgeColor: apt.status === "confirmed" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800",
    })),
    ...admissions.map((adm) => ({
      id: `adm-${adm.id}`,
      type: "admission" as const,
      title: `Hospital Admission ${adm.status === "requested" ? "Requested" : adm.status.charAt(0).toUpperCase() + adm.status.slice(1)}`,
      description: `Admitted on ${new Date(adm.admissionDate).toLocaleDateString("en-IN")}${adm.dischargeDate ? ` - Discharged ${new Date(adm.dischargeDate).toLocaleDateString("en-IN")}` : ""}`,
      date: adm.createdAt,
      icon: <Building2 className="h-4 w-4" />,
      badgeColor: adm.status === "admitted" ? "bg-emerald-100 text-emerald-800" : adm.status === "discharged" ? "bg-muted text-muted-foreground" : "bg-blue-100 text-blue-800",
    })),
    ...feedbacks.map((fb) => ({
      id: `fb-${fb.id}`,
      type: "feedback" as const,
      title: `Feedback Submitted`,
      description: `Rated ${fb.rating}/5 - "${fb.comment.length > 60 ? fb.comment.slice(0, 60) + "..." : fb.comment}"`,
      date: fb.createdAt,
      icon: <MessageSquare className="h-4 w-4" />,
      badgeColor: "bg-blue-100 text-blue-800",
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  async function submitFeedback() {
    if (!feedbackRating || !feedbackComment) {
      toast.error("Please provide a rating and comment")
      return
    }
    setSubmittingFeedback(true)
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: patient?.id,
          assessmentId: feedbackAssessmentId,
          hospitalId: null,
          rating: feedbackRating,
          comment: feedbackComment,
          serviceRating: feedbackService,
          assessmentAccuracy: feedbackAccuracy,
        }),
      })
      const data = await res.json()
      if (data.error) {
        toast.error(data.error)
      } else {
        toast.success("Thank you for your feedback!")
        setFeedbackRating(0)
        setFeedbackComment("")
        setFeedbackService(0)
        setFeedbackAccuracy(0)
        fetchDashboard()
      }
    } catch {
      toast.error("Failed to submit feedback")
    } finally {
      setSubmittingFeedback(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Welcome Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, {patient?.name}
          </h1>
          <p className="text-muted-foreground">Your complete health overview</p>
        </div>
        <Button onClick={() => setStep("symptoms")} className="gap-2">
          <Stethoscope className="h-4 w-4" /> New Assessment
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard
          icon={<Activity className="h-5 w-5 text-primary" />}
          label="Assessments"
          value={assessments.length}
        />
        <StatCard
          icon={<Calendar className="h-5 w-5 text-primary" />}
          label="Appointments"
          value={appointments.length}
        />
        <StatCard
          icon={<Building2 className="h-5 w-5 text-primary" />}
          label="Admissions"
          value={admissions.length}
        />
        <StatCard
          icon={<Pill className="h-5 w-5 text-primary" />}
          label="Prescriptions"
          value={prescriptions.length}
        />
      </div>

      {/* Recent Activity Timeline */}
      {activityTimeline.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
            <Clock className="h-5 w-5 text-primary" />
            Recent Activity
          </h2>
          <Card className="border-border">
            <CardContent className="p-4">
              <div className="flex flex-col gap-0">
                {activityTimeline.slice(0, 8).map((item, index) => (
                  <div key={item.id} className="relative flex gap-4 pb-4 last:pb-0">
                    {/* Timeline line */}
                    {index < Math.min(activityTimeline.length, 8) - 1 && (
                      <div className="absolute left-[15px] top-8 h-[calc(100%-16px)] w-px bg-border" />
                    )}
                    {/* Icon circle */}
                    <div className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${item.badgeColor}`}>
                      {item.icon}
                    </div>
                    {/* Content */}
                    <div className="flex-1 pt-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-sm font-medium text-card-foreground">{item.title}</p>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {formatRelativeTime(item.date)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              {activityTimeline.length > 8 && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  + {activityTimeline.length - 8} more events. Check individual tabs for full history.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Tabs */}
      <Tabs defaultValue="assessments" className="w-full">
        <TabsList className="mb-6 w-full justify-start overflow-x-auto">
          <TabsTrigger value="assessments" className="gap-1.5">
            <Brain className="h-4 w-4" /> Assessments
          </TabsTrigger>
          <TabsTrigger value="appointments" className="gap-1.5">
            <Calendar className="h-4 w-4" /> Appointments
          </TabsTrigger>
          <TabsTrigger value="admissions" className="gap-1.5">
            <Building2 className="h-4 w-4" /> Admissions
          </TabsTrigger>
          <TabsTrigger value="prescriptions" className="gap-1.5">
            <Pill className="h-4 w-4" /> Prescriptions
          </TabsTrigger>
          <TabsTrigger value="profile" className="gap-1.5">
            <User className="h-4 w-4" /> Profile
          </TabsTrigger>
          <TabsTrigger value="feedback" className="gap-1.5">
            <MessageSquare className="h-4 w-4" /> Feedback
          </TabsTrigger>
        </TabsList>

        {/* Assessments Tab */}
        <TabsContent value="assessments">
          {assessments.length === 0 ? (
            <EmptyState
              icon={<Activity className="h-8 w-8" />}
              title="No assessments yet"
              description="Start your first health check to receive an AI-powered assessment."
              action={
                <Button onClick={() => setStep("symptoms")} className="gap-2">
                  <Stethoscope className="h-4 w-4" /> Start Assessment
                </Button>
              }
            />
          ) : (
            <div className="flex flex-col gap-4">
              {assessments.map((a) => (
                <Card key={a.id} className="border-border">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-card-foreground">{a.disease}</h3>
                          <IntensityBadge intensity={a.intensity} />
                        </div>
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                          {a.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(a.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Building2 className="h-3 w-3" />
                            {a.recommendedHospitals?.length || 0} hospitals
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setCurrentAssessment(a)
                          setStep("assessment")
                        }}
                      >
                        View <ChevronRight className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Appointments Tab */}
        <TabsContent value="appointments">
          {appointments.length === 0 ? (
            <EmptyState
              icon={<Calendar className="h-8 w-8" />}
              title="No appointments"
              description="Book an appointment from your assessment page."
            />
          ) : (
            <div className="flex flex-col gap-4">
              {appointments.map((apt) => (
                <Card key={apt.id} className="border-border">
                  <CardContent className="flex items-center justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="font-medium text-card-foreground">
                          {new Date(apt.date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </span>
                        <span className="text-sm text-muted-foreground">at {apt.time}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{apt.notes}</p>
                    </div>
                    <AppointmentStatusBadge status={apt.status} />
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Admissions Tab */}
        <TabsContent value="admissions">
          {admissions.length === 0 ? (
            <EmptyState
              icon={<Building2 className="h-8 w-8" />}
              title="No admissions"
              description="Admission requests will appear here when you request one."
            />
          ) : (
            <div className="flex flex-col gap-4">
              {admissions.map((adm) => (
                <Card key={adm.id} className="border-border">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-primary" />
                          <span className="font-medium text-card-foreground">Hospital Admission</span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Requested: {new Date(adm.admissionDate).toLocaleDateString("en-IN")}
                        </p>
                        {adm.dischargeDate && (
                          <p className="text-sm text-muted-foreground">
                            Discharged: {new Date(adm.dischargeDate).toLocaleDateString("en-IN")}
                          </p>
                        )}
                      </div>
                      <AdmissionStatusBadge status={adm.status} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Prescriptions Tab */}
        <TabsContent value="prescriptions">
          {prescriptions.length === 0 ? (
            <EmptyState
              icon={<Pill className="h-8 w-8" />}
              title="No prescriptions"
              description="Prescriptions from your doctors will appear here."
            />
          ) : (
            <div className="flex flex-col gap-4">
              {prescriptions.map((rx) => (
                <Card key={rx.id} className="border-border">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-primary" />
                      <span className="font-medium text-card-foreground">Prescription</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(rx.createdAt).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                    <Separator className="my-3" />
                    <div className="flex flex-col gap-2">
                      {rx.medicines.map((med, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm">
                          <Pill className="mt-0.5 h-3 w-3 text-primary" />
                          <div>
                            <span className="font-medium text-card-foreground">{med.name}</span>
                            <span className="text-muted-foreground">
                              {" "} - {med.dosage}, {med.frequency} for {med.duration}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    {rx.notes && (
                      <p className="mt-3 text-sm text-muted-foreground">
                        Note: {rx.notes}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Patient Profile</CardTitle>
              <CardDescription>Your personal and contact information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <ProfileField icon={<User className="h-4 w-4" />} label="Name" value={patient?.name} />
                <ProfileField icon={<Phone className="h-4 w-4" />} label="Phone" value={patient?.phone} />
                <ProfileField icon={<FileText className="h-4 w-4" />} label="Email" value={patient?.email} />
                <ProfileField icon={<MapPin className="h-4 w-4" />} label="Address" value={patient?.address} />
                <ProfileField icon={<Heart className="h-4 w-4" />} label="Next of Kin" value={patient?.nextOfKin} />
                <ProfileField icon={<Phone className="h-4 w-4" />} label="Next of Kin Phone" value={patient?.nextOfKinPhone} />
              </div>
              <Separator className="my-4" />
              <Button variant="outline" onClick={() => setStep("details")}>
                Edit Profile
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Feedback Tab */}
        <TabsContent value="feedback">
          <div className="flex flex-col gap-6">
            {/* Submit Feedback */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Share Your Feedback</CardTitle>
                <CardDescription>
                  Help us improve by rating your assessment and services
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                {assessments.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <Label className="text-card-foreground">Select Assessment</Label>
                    <div className="flex flex-wrap gap-2">
                      {assessments.map((a) => (
                        <Badge
                          key={a.id}
                          variant={feedbackAssessmentId === a.id ? "default" : "outline"}
                          className="cursor-pointer"
                          onClick={() => setFeedbackAssessmentId(a.id)}
                        >
                          {a.disease}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <Label className="text-card-foreground">Overall Rating</Label>
                  <StarRating value={feedbackRating} onChange={setFeedbackRating} />
                </div>

                <div className="flex flex-col gap-2">
                  <Label className="text-card-foreground">Assessment Accuracy</Label>
                  <StarRating value={feedbackAccuracy} onChange={setFeedbackAccuracy} />
                </div>

                <div className="flex flex-col gap-2">
                  <Label className="text-card-foreground">Service Quality</Label>
                  <StarRating value={feedbackService} onChange={setFeedbackService} />
                </div>

                <div className="flex flex-col gap-2">
                  <Label className="text-card-foreground">Your Comments</Label>
                  <Textarea
                    placeholder="Tell us about your experience..."
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    rows={3}
                  />
                </div>

                <Button
                  onClick={submitFeedback}
                  disabled={submittingFeedback}
                  className="gap-2"
                >
                  {submittingFeedback ? "Submitting..." : "Submit Feedback"}
                </Button>
              </CardContent>
            </Card>

            {/* Past Feedback */}
            {feedbacks.length > 0 && (
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Your Past Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-3">
                    {feedbacks.map((fb) => (
                      <div key={fb.id} className="rounded-lg border border-border p-4">
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${i < fb.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"}`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(fb.createdAt).toLocaleDateString("en-IN")}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">{fb.comment}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Sub-components

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <Card className="border-border">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent">
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold text-card-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function IntensityBadge({ intensity }: { intensity: string }) {
  const colors: Record<string, string> = {
    mild: "bg-emerald-100 text-emerald-800",
    moderate: "bg-amber-100 text-amber-800",
    severe: "bg-orange-100 text-orange-800",
    critical: "bg-red-100 text-red-800",
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${colors[intensity] || colors.mild}`}>
      {intensity.charAt(0).toUpperCase() + intensity.slice(1)}
    </span>
  )
}

function AppointmentStatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: "bg-amber-100 text-amber-800",
    confirmed: "bg-emerald-100 text-emerald-800",
    completed: "bg-muted text-muted-foreground",
    cancelled: "bg-red-100 text-red-800",
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${colors[status] || colors.pending}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

function AdmissionStatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    requested: "bg-amber-100 text-amber-800",
    approved: "bg-blue-100 text-blue-800",
    admitted: "bg-emerald-100 text-emerald-800",
    discharged: "bg-muted text-muted-foreground",
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${colors[status] || colors.requested}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

function ProfileField({ icon, label, value }: { icon: React.ReactNode; label: string; value?: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-primary">{icon}</div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-card-foreground">{value || "Not provided"}</p>
      </div>
    </div>
  )
}

function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          className="transition-transform hover:scale-110"
          aria-label={`Rate ${i} star${i > 1 ? "s" : ""}`}
        >
          <Star
            className={`h-6 w-6 ${i <= value ? "fill-amber-400 text-amber-400" : "text-muted-foreground"}`}
          />
        </button>
      ))}
    </div>
  )
}

function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode
  title: string
  description: string
  action?: React.ReactNode
}) {
  return (
    <Card className="border-border">
      <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
        <div className="text-muted-foreground">{icon}</div>
        <h3 className="font-semibold text-card-foreground">{title}</h3>
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
        {action}
      </CardContent>
    </Card>
  )
}

function formatRelativeTime(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })
}
