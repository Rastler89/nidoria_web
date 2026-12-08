import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/legal-page"

export const metadata: Metadata = { title: "Política de cookies · Nidoria" }

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies">
      <section>
        <p>
          Nidoria solo usa cookies y almacenamiento local <strong>técnicos</strong>, necesarios para que puedas iniciar
          sesión y jugar. No usamos cookies de publicidad, analítica ni de terceros. Por eso, según el artículo 22.2 de
          la LSSI-CE, no necesitan tu consentimiento, pero te explicamos cuáles son.
        </p>
      </section>

      <section>
        <h2>Cookies</h2>
        <table>
          <thead>
            <tr><th>Nombre</th><th>Para qué sirve</th><th>Duración</th></tr>
          </thead>
          <tbody>
            <tr><td>auth_token</td><td>Mantener tu sesión iniciada</td><td>7 días</td></tr>
            <tr><td>refresh_token</td><td>Renovar la sesión sin pedirte la contraseña</td><td>7 días</td></tr>
            <tr><td>user_data</td><td>Mostrar tu nombre de usuario sin volver a pedirlo al servidor</td><td>7 días</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Almacenamiento local del navegador</h2>
        <ul>
          <li>Preferencias de tema y de accesibilidad (modo para daltonismo).</li>
          <li>Si ya has visto el tutorial, los avisos o la invitación a instalar la app.</li>
          <li>Una copia del estado de tu colonia y de las páginas visitadas para cargar más rápido y funcionar sin conexión.</li>
        </ul>
      </section>

      <section>
        <h2>Cómo borrarlas</h2>
        <p>
          Al cerrar sesión se eliminan las cookies de sesión. También puedes borrar las cookies y el almacenamiento
          local desde la configuración de tu navegador; si lo haces, tendrás que volver a iniciar sesión.
        </p>
      </section>
    </LegalPage>
  )
}
