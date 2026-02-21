"use client"

import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Heart, LogOut, LayoutDashboard, Stethoscope } from "lucide-react"

export function Header() {
  const { patient, step, setStep, logout } = useApp()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button
          onClick={() => patient ? setStep("dashboard") : setStep("login")}
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Heart className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-foreground">
              Vital Health
            </span>
            <span className="ml-1.5 hidden text-xs text-muted-foreground sm:inline">
              vitalhealth.in
            </span>
          </div>
        </button>

        {patient && (
          <nav className="flex items-center gap-1">
            <Button
              variant={step === "dashboard" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setStep("dashboard")}
              className="gap-1.5"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </Button>
            <Button
              variant={step === "symptoms" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setStep("symptoms")}
              className="gap-1.5"
            >
              <Stethoscope className="h-4 w-4" />
              <span className="hidden sm:inline">New Assessment</span>
            </Button>
            <div className="ml-2 h-6 w-px bg-border" />
            <span className="ml-2 hidden text-sm text-muted-foreground lg:inline">
              {patient.name}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="ml-1 gap-1.5 text-muted-foreground hover:text-destructive"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
