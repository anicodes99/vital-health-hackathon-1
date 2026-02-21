"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Stethoscope, X, Plus, ArrowRight, FileText, Droplets, ClipboardList } from "lucide-react"
import { toast } from "sonner"

const COMMON_SYMPTOMS = [
  "Fever",
  "Headache",
  "Cough",
  "Fatigue",
  "Body Pain",
  "Nausea",
  "Dizziness",
  "Sore Throat",
  "Chest Pain",
  "Shortness of Breath",
  "Stomach Pain",
  "Diarrhea",
  "Vomiting",
  "Joint Pain",
  "Skin Rash",
  "Loss of Appetite",
  "Insomnia",
  "Back Pain",
]

export function SymptomsStep() {
  const { patient, setCurrentAssessment, setStep } = useApp()
  const [loading, setLoading] = useState(false)
  const [symptoms, setSymptoms] = useState<string[]>([])
  const [customSymptom, setCustomSymptom] = useState("")
  const [symptomDescription, setSymptomDescription] = useState("")
  const [pastPrescriptions, setPastPrescriptions] = useState("")
  const [bloodWork, setBloodWork] = useState("")
  const [reports, setReports] = useState("")

  function toggleSymptom(symptom: string) {
    setSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    )
  }

  function addCustomSymptom() {
    if (customSymptom.trim() && !symptoms.includes(customSymptom.trim())) {
      setSymptoms((prev) => [...prev, customSymptom.trim()])
      setCustomSymptom("")
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (symptoms.length === 0) {
      toast.error("Please select or enter at least one symptom")
      return
    }
    if (!symptomDescription.trim()) {
      toast.error("Please describe your symptoms in detail")
      return
    }

    setLoading(true)
    try {
      // Create medical record
      const recordRes = await fetch("/api/medical", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: patient?.id,
          symptoms,
          symptomDescription,
          pastPrescriptions,
          bloodWork,
          reports,
        }),
      })
      const recordData = await recordRes.json()

      // Get AI assessment
      const assessRes = await fetch("/api/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: patient?.id,
          recordId: recordData.record.id,
          symptoms,
          symptomDescription,
          pastPrescriptions,
          bloodWork,
          reports,
        }),
      })
      const assessData = await assessRes.json()

      if (assessData.error) {
        toast.error(assessData.error)
        return
      }

      setCurrentAssessment(assessData.assessment)
      toast.success("Assessment complete!")
      setStep("assessment")
    } catch {
      toast.error("Failed to generate assessment. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-start justify-center px-4 py-10">
      <Card className="w-full max-w-3xl border-border shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Stethoscope className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-xl text-card-foreground">Health Assessment</CardTitle>
              <CardDescription>
                Tell us about your symptoms and medical history
              </CardDescription>
            </div>
          </div>
          {/* Progress indicator */}
          <div className="mt-4 flex gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-primary" />
            <div className="h-1.5 flex-1 rounded-full bg-primary" />
            <div className="h-1.5 flex-1 rounded-full bg-primary" />
            <div className="h-1.5 flex-1 rounded-full bg-border" />
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Symptom Selection */}
            <div className="flex flex-col gap-3">
              <Label className="text-card-foreground">
                Select Your Symptoms <span className="text-destructive">*</span>
              </Label>
              <div className="flex flex-wrap gap-2">
                {COMMON_SYMPTOMS.map((symptom) => (
                  <Badge
                    key={symptom}
                    variant={symptoms.includes(symptom) ? "default" : "outline"}
                    className="cursor-pointer px-3 py-1.5 text-sm transition-colors"
                    onClick={() => toggleSymptom(symptom)}
                  >
                    {symptom}
                    {symptoms.includes(symptom) && (
                      <X className="ml-1 h-3 w-3" />
                    )}
                  </Badge>
                ))}
              </div>

              {/* Custom symptom */}
              <div className="flex gap-2">
                <Input
                  placeholder="Add other symptom..."
                  value={customSymptom}
                  onChange={(e) => setCustomSymptom(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      addCustomSymptom()
                    }
                  }}
                />
                <Button type="button" variant="outline" size="icon" onClick={addCustomSymptom}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {symptoms.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-xs font-medium text-muted-foreground">Selected:</span>
                  {symptoms.map((s) => (
                    <Badge key={s} className="gap-1 text-xs">
                      {s}
                      <button type="button" onClick={() => toggleSymptom(s)}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Detailed Description */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="description" className="flex items-center gap-2 text-card-foreground">
                <ClipboardList className="h-4 w-4 text-primary" />
                Describe Your Symptoms in Detail <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="When did the symptoms start? How severe are they? Any triggers you noticed?..."
                value={symptomDescription}
                onChange={(e) => setSymptomDescription(e.target.value)}
                rows={4}
                required
              />
            </div>

            {/* Past Prescriptions */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="prescriptions" className="flex items-center gap-2 text-card-foreground">
                <FileText className="h-4 w-4 text-primary" />
                Past Prescriptions
              </Label>
              <Textarea
                id="prescriptions"
                placeholder="List any medications you are currently taking or have taken recently..."
                value={pastPrescriptions}
                onChange={(e) => setPastPrescriptions(e.target.value)}
                rows={3}
              />
            </div>

            {/* Blood Work */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="bloodwork" className="flex items-center gap-2 text-card-foreground">
                <Droplets className="h-4 w-4 text-primary" />
                Blood Work Results
              </Label>
              <Textarea
                id="bloodwork"
                placeholder="Enter any recent blood test results (e.g., CBC, sugar levels, thyroid)..."
                value={bloodWork}
                onChange={(e) => setBloodWork(e.target.value)}
                rows={3}
              />
            </div>

            {/* Reports */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="reports" className="flex items-center gap-2 text-card-foreground">
                <FileText className="h-4 w-4 text-primary" />
                Medical Reports
              </Label>
              <Textarea
                id="reports"
                placeholder="Describe any recent medical reports, X-rays, MRI, CT scans, etc..."
                value={reports}
                onChange={(e) => setReports(e.target.value)}
                rows={3}
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="mt-2 gap-2"
              size="lg"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  Get AI Assessment
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
