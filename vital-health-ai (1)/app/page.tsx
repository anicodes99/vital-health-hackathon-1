"use client"

import { AppProvider, useApp } from "@/lib/app-context"
import { Header } from "@/components/header"
import { LoginStep } from "@/components/login-step"
import { DetailsStep } from "@/components/details-step"
import { SymptomsStep } from "@/components/symptoms-step"
import { AssessmentStep } from "@/components/assessment-step"
import { DashboardStep } from "@/components/dashboard-step"

function AppContent() {
  const { step } = useApp()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {step === "login" && <LoginStep />}
        {step === "details" && <DetailsStep />}
        {step === "symptoms" && <SymptomsStep />}
        {step === "assessment" && <AssessmentStep />}
        {step === "dashboard" && <DashboardStep />}
      </main>
    </div>
  )
}

export default function HomePage() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
