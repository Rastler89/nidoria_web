"use client"
import { use, useState } from "react"
import type React from "react"
import Link from "next/link"
import { FormField } from "@/components/ui/form-field"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/ui/navigation"

const MIN_PASSWORD_LENGTH = 6

export default function ResetPasswordPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params)
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const validate = () => {
    const next: Record<string, string> = {}
    if (password.length < MIN_PASSWORD_LENGTH) {
      next.password = `Debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`
    }
    if (password !== confirmPassword) {
      next.confirmPassword = "Las contraseñas no coinciden"
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsLoading(true)
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setErrors({ submit: data.error || "No se pudo cambiar la contraseña." })
        return
      }
      setDone(true)
    } catch {
      setErrors({ submit: "Error de conexión con el hormiguero." })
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
            <h1 className="text-4xl font-bold text-foreground mb-2">Nueva contraseña</h1>
          </div>

          <div className="nest-chamber p-8 shadow-2xl relative overflow-hidden">
            {done ? (
              <div className="space-y-6 text-center">
                <p className="text-foreground">Contraseña actualizada. Ya puedes iniciar sesión.</p>
                <Button asChild className="w-full rounded-xl">
                  <Link href="/login">Iniciar sesión</Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <FormField
                    label="Nueva contraseña"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={setPassword}
                    error={errors.password}
                    required
                    className="bg-muted/20 border-primary/20"
                  />
                  <FormField
                    label="Repite la contraseña"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    error={errors.confirmPassword}
                    required
                    className="bg-muted/20 border-primary/20"
                  />
                </div>

                {errors.submit && (
                  <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center space-y-2">
                    <p>{errors.submit}</p>
                    <Link href="/forgot-password" className="underline font-bold">
                      Pedir un enlace nuevo
                    </Link>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-6 text-lg rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 amber-glow font-bold transition-all active:scale-95"
                >
                  {isLoading ? "Guardando..." : "Cambiar contraseña"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
