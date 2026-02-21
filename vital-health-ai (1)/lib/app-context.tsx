"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import type { Patient, Assessment } from "./types"

type Step = "login" | "details" | "symptoms" | "assessment" | "dashboard"

interface AppContextType {
  step: Step
  setStep: (step: Step) => void
  patient: Patient | null
  setPatient: (patient: Patient | null) => void
  currentAssessment: Assessment | null
  setCurrentAssessment: (assessment: Assessment | null) => void
  dashboardKey: number
  logout: () => void
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [step, setStepRaw] = useState<Step>("login")
  const [patient, setPatient] = useState<Patient | null>(null)
  const [currentAssessment, setCurrentAssessment] = useState<Assessment | null>(null)
  const [dashboardKey, setDashboardKey] = useState(0)

  const setStep = useCallback((newStep: Step) => {
    if (newStep === "dashboard") {
      setDashboardKey((k) => k + 1)
    }
    setStepRaw(newStep)
  }, [])

  const logout = useCallback(() => {
    setPatient(null)
    setCurrentAssessment(null)
    setStepRaw("login")
  }, [])

  return (
    <AppContext.Provider
      value={{
        step,
        setStep,
        patient,
        setPatient,
        currentAssessment,
        setCurrentAssessment,
        dashboardKey,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
