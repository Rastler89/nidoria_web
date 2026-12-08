import Link from "next/link"
import type { ReactNode } from "react"
import { Navigation } from "@/components/ui/navigation"
import { LEGAL } from "@/lib/legal"

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-4xl font-bold text-foreground mb-2">{title}</h1>
        <p className="text-sm text-muted-foreground mb-10">Última actualización: {LEGAL.lastUpdated}</p>
        <div className="space-y-8 text-foreground/90 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:text-accent [&_a]:underline [&_table]:w-full [&_table]:text-sm [&_th]:text-left [&_th]:p-2 [&_td]:p-2 [&_td]:align-top [&_tr]:border-b [&_tr]:border-border">
          {children}
        </div>
        <nav className="mt-12 pt-6 border-t border-border flex flex-wrap gap-4 text-sm">
          <Link href="/legal/aviso-legal" className="text-accent hover:underline">Aviso legal</Link>
          <Link href="/legal/privacidad" className="text-accent hover:underline">Política de privacidad</Link>
          <Link href="/legal/cookies" className="text-accent hover:underline">Política de cookies</Link>
        </nav>
      </main>
    </div>
  )
}
