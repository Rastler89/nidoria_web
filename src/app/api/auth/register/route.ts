import { type NextRequest, NextResponse } from "next/server"
import { getServerApiHost, serverApiUrl } from "@/lib/api-server-host"
import { resolveAppOrigin } from "@/lib/app-origin"

export async function POST(request: NextRequest) {
  try {
    let payload: { email?: string; username?: string; password?: string }
    try {
      payload = await request.json()
    } catch {
      return NextResponse.json({ error: "JSON inválido" }, { status: 400 })
    }

    const { email, username, password } = payload

    if (!getServerApiHost()) {
      console.error("DB_HOST is not defined in environment variables")
      return NextResponse.json({ error: "Configuration error" }, { status: 500 })
    }

    const appOrigin = resolveAppOrigin(request)

    const res = await fetch(serverApiUrl("auth/register"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(appOrigin ? { "x-app-origin": appOrigin } : {}),
      },
      body: JSON.stringify({ email, username, password }),
    })

    const data = await res.json().catch(() => ({}))

    if (!res.ok) {
      return NextResponse.json(
        {
          error: data.message || "No se pudo completar el registro.",
          details: data.details,
        },
        { status: res.status },
      )
    }

    return NextResponse.json({ user: data }, { status: 201 })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
