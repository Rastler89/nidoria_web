import { type NextRequest, NextResponse } from "next/server"
import { getServerApiHost, serverApiUrl } from "@/lib/api-server-host"
import { resolveAppOrigin } from "@/lib/app-origin"

/** Pide a la API un enlace para restablecer la contraseña. */
export async function POST(request: NextRequest) {
  let email: unknown
  try {
    ;({ email } = await request.json())
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 })
  }

  if (!getServerApiHost()) {
    console.error("DB_HOST is not defined in environment variables")
    return NextResponse.json({ error: "Configuration error" }, { status: 500 })
  }

  try {
    const appOrigin = resolveAppOrigin(request)
    const res = await fetch(serverApiUrl("auth/forgot-password"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(appOrigin ? { "x-app-origin": appOrigin } : {}),
      },
      body: JSON.stringify({ email }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      return NextResponse.json(
        { error: data.message || "No se pudo enviar el enlace." },
        { status: res.status },
      )
    }
    return NextResponse.json({ message: data.message }, { status: 200 })
  } catch (error) {
    console.error("Forgot password error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
