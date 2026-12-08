import { type NextRequest, NextResponse } from "next/server"
import { getServerApiHost, serverApiUrl } from "@/lib/api-server-host"

/** Cambia la contraseña con el token del enlace del correo. */
export async function POST(request: NextRequest) {
  let token: unknown
  let password: unknown
  try {
    ;({ token, password } = await request.json())
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 })
  }

  if (!getServerApiHost()) {
    console.error("DB_HOST is not defined in environment variables")
    return NextResponse.json({ error: "Configuration error" }, { status: 500 })
  }

  try {
    const res = await fetch(serverApiUrl("auth/reset-password"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      return NextResponse.json(
        { error: data.message || "No se pudo cambiar la contraseña." },
        { status: res.status },
      )
    }
    return NextResponse.json({ message: data.message }, { status: 200 })
  } catch (error) {
    console.error("Reset password error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
