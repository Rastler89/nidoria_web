import type { NextRequest } from "next/server"

/**
 * Origen público del frontend (el que ve el jugador). La API lo usa para
 * armar los enlaces de los correos cuando no hay APP_URL.
 */
export function resolveAppOrigin(request: NextRequest): string | undefined {
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim()
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim()

  if (forwardedHost) {
    return `${forwardedProto ?? "https"}://${forwardedHost}`
  }

  return request.nextUrl.origin
}
