"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { ArrowRight, MapPin, UserPlus, Mail, Home, Phone } from "lucide-react"
import { toast } from "sonner"

export function DetailsStep() {
  const { patient, setPatient, setStep } = useApp()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    email: patient?.email || "",
    address: patient?.address || "",
    nextOfKin: patient?.nextOfKin || "",
    nextOfKinPhone: patient?.nextOfKinPhone || "",
    relativesPhones: patient?.relativesPhones?.join(", ") || "",
    locationPermission: patient?.locationPermission || false,
  })

  function updateField(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.email || !form.address || !form.nextOfKin) {
      toast.error("Please fill in all required fields")
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/patient", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: patient?.id,
          email: form.email,
          address: form.address,
          nextOfKin: form.nextOfKin,
          nextOfKinPhone: form.nextOfKinPhone,
          relativesPhones: form.relativesPhones
            .split(",")
            .map((p) => p.trim())
            .filter(Boolean),
          locationPermission: form.locationPermission,
        }),
      })
      const data = await res.json()
      if (data.error) {
        toast.error(data.error)
        return
      }
      setPatient(data.patient)
      toast.success("Profile updated successfully!")
      setStep("symptoms")
    } catch {
      toast.error("Failed to update profile. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-start justify-center px-4 py-10">
      <Card className="w-full max-w-2xl border-border shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <UserPlus className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-xl text-card-foreground">Complete Your Profile</CardTitle>
              <CardDescription>We need a few more details to serve you better</CardDescription>
            </div>
          </div>
          {/* Progress indicator */}
          <div className="mt-4 flex gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-primary" />
            <div className="h-1.5 flex-1 rounded-full bg-primary" />
            <div className="h-1.5 flex-1 rounded-full bg-border" />
            <div className="h-1.5 flex-1 rounded-full bg-border" />
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-card-foreground">
                  Email Address <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="address" className="text-card-foreground">
                  Address <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Home className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="address"
                    type="text"
                    placeholder="Your full address"
                    value={form.address}
                    onChange={(e) => updateField("address", e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="nextOfKin" className="text-card-foreground">
                  Next of Kin <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="nextOfKin"
                  type="text"
                  placeholder="Name of next of kin"
                  value={form.nextOfKin}
                  onChange={(e) => updateField("nextOfKin", e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="nextOfKinPhone" className="text-card-foreground">Next of Kin Phone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="nextOfKinPhone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.nextOfKinPhone}
                    onChange={(e) => updateField("nextOfKinPhone", e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="relativesPhones" className="text-card-foreground">
                Relatives Phone Numbers
              </Label>
              <Input
                id="relativesPhones"
                type="text"
                placeholder="Comma-separated phone numbers"
                value={form.relativesPhones}
                onChange={(e) => updateField("relativesPhones", e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Add multiple numbers separated by commas for emergency contact
              </p>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/50 p-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-card-foreground">Location Tracking</p>
                  <p className="text-xs text-muted-foreground">
                    Allow us to find nearby hospitals and clinics
                  </p>
                </div>
              </div>
              <Switch
                checked={form.locationPermission}
                onCheckedChange={(checked) => updateField("locationPermission", checked)}
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="mt-2 gap-2"
              size="lg"
            >
              {loading ? "Saving..." : "Continue to Health Check"}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
