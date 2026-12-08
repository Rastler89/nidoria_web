import { type NextRequest, NextResponse } from "next/server"
import { serverApiUrl } from "@/lib/api-server-host"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    const res = await fetch(serverApiUrl("auth/login"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({username: email, password: password}),
    });
    const data = await res.json().catch(() => ({}));

    if (res.status === 429) {
      // Demasiados intentos fallidos: se reenvía el mensaje de la API, que
      // dice cuánto falta para poder volver a intentarlo.
      return NextResponse.json(
        { error: data.message || "Demasiados intentos fallidos. Inténtalo más tarde." },
        { status: 429 },
      )
    }

    if(!res.ok) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    return NextResponse.json({ token: data.access_token, user: data.user, refreshToken: data.refresh_token},{status: 200});
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
