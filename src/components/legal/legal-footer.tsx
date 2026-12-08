import Link from "next/link"

/** Pie con los enlaces legales, para las páginas públicas. */
export function LegalFooter() {
  return (
    <footer className="relative z-10 border-t border-border/50 py-6 px-4">
      <nav className="max-w-6xl mx-auto flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
        <span>&copy; {new Date().getFullYear()} Nidoria</span>
        <Link href="/legal/aviso-legal" className="hover:text-foreground hover:underline">Aviso legal</Link>
        <Link href="/legal/privacidad" className="hover:text-foreground hover:underline">Privacidad</Link>
        <Link href="/legal/cookies" className="hover:text-foreground hover:underline">Cookies</Link>
      </nav>
    </footer>
  )
}
