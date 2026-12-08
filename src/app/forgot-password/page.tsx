"use client"
import { useState } from "react"
import type React from "react"
import Link from "next/link"
import { FormField } from "@/components/ui/form-field"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/ui/navigation"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [sentMessage, setSentMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Introduce un email válido")
      return
    }

    setIsLoading(true)
    setError("")
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || "No se pudo enviar el enlace. Inténtalo de nuevo.")
        return
      }
      setSentMessage(
        data.message ||
          "Si el correo corresponde a una cuenta, te hemos enviado un enlace para restablecer la contraseña.",
      )
    } catch {
      setError("Error de conexión con el hormiguero.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background ant-texture">
      <Navigation />
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-64px)] p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Recuperar acceso</h1>
            <p className="text-muted-foreground">
              Te enviaremos un enlace para elegir una contraseña nueva.
            </p>
          </div>

          <div className="nest-chamber p-8 shadow-2xl relative overflow-hidden">
            {sentMessage ? (
              <div className="space-y-6 text-center">
                <p className="text-foreground">{sentMessage}</p>
                <p className="text-sm text-muted-foreground">
                  El enlace caduca en 1 hora. Revisa también la carpeta de spam.
                </p>
                <Button asChild className="w-full rounded-xl">
                  <Link href="/login">Volver a iniciar sesión</Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <FormField
                  label="Correo Electrónico"
                  type="email"
                  placeholder="reina@nidoria.com"
                  value={email}
                  onChange={(v) => {
                    setEmail(v)
                    if (error) setError("")
                  }}
                  error={error}
                  required
                  className="bg-muted/20 border-primary/20"
                />

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-6 text-lg rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 amber-glow font-bold transition-all active:scale-95"
                >
                  {isLoading ? "Enviando..." : "Enviar enlace"}
                </Button>

                <div className="text-center pt-4 border-t border-primary/10">
                  <Link href="/login" className="text-sm text-accent hover:underline">
                    Volver a iniciar sesión
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
