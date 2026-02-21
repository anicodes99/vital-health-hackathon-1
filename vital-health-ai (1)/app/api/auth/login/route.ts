import { loginPatient } from "@/lib/store"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { phone, name } = await req.json()

    if (!phone || !name) {
      return NextResponse.json({ error: "Phone and name are required" }, { status: 400 })
    }

    const { patient, isNew } = loginPatient(phone, name)

    return NextResponse.json({ patient, isNew })
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
