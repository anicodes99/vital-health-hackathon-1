"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Phone, User, ArrowRight, ShieldCheck, Brain, Hospital } from "lucide-react"
import { toast } from "sonner"

export function LoginStep() {
  const { setStep, setPatient } = useApp()
  const [phone, setPhone] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    if (!phone || !name) {
      toast.error("Please enter both your name and phone number")
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, name }),
      })
      const data = await res.json()
      if (data.error) {
        toast.error(data.error)
        return
      }
      setPatient(data.patient)
      toast.success(`Welcome${data.isNew ? "" : " back"}, ${data.patient.name}!`)

      if (data.isNew || !data.patient.email) {
        setStep("details")
      } else {
        setStep("dashboard")
      }
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center px-4 py-12">
      {/* Hero Section */}
      <div className="mb-10 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary shadow-lg">
          <Heart className="h-10 w-10 text-primary-foreground" />
        </div>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Welcome to Vital Health
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Your AI-powered health companion. Get instant assessments, connect with top doctors, and manage your health journey.
        </p>
      </div>

      {/* Login Card */}
      <Card className="w-full max-w-md border-border shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-xl text-card-foreground">Get Started</CardTitle>
          <CardDescription>
            Enter your details to access your health portal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name" className="text-card-foreground">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="phone" className="text-card-foreground">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="mt-2 gap-2"
              size="lg"
            >
              {loading ? "Signing in..." : "Continue"}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Features */}
      <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
        <FeatureCard
          icon={<Brain className="h-6 w-6 text-primary" />}
          title="AI Assessment"
          description="Get instant AI-powered health analysis based on your symptoms"
        />
        <FeatureCard
          icon={<Hospital className="h-6 w-6 text-primary" />}
          title="Hospital Network"
          description="Connect with top hospitals in Bhubaneswar, Cuttack & Rourkela"
        />
        <FeatureCard
          icon={<ShieldCheck className="h-6 w-6 text-primary" />}
          title="Secure & Private"
          description="Your medical data is protected and accessible only to you"
        />
      </div>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
        {icon}
      </div>
      <h3 className="font-semibold text-card-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}
