import { hospitals } from "@/lib/hospital-data"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const city = req.nextUrl.searchParams.get("city")
  const specialty = req.nextUrl.searchParams.get("specialty")

  let filtered = hospitals

  if (city) {
    filtered = filtered.filter((h) => h.city.toLowerCase() === city.toLowerCase())
  }

  if (specialty) {
    filtered = filtered.filter((h) =>
      h.specialties.some((s) => s.toLowerCase().includes(specialty.toLowerCase()))
    )
  }

  return NextResponse.json({ hospitals: filtered })
}
