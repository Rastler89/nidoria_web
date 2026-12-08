import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/legal-page"
import { LEGAL } from "@/lib/legal"

export const metadata: Metadata = { title: "Aviso legal · Nidoria" }

export default function AvisoLegalPage() {
  return (
    <LegalPage title="Aviso legal">
      <section>
        <h2>Titular del sitio</h2>
        <p>
          En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de
          Comercio Electrónico (LSSI-CE), se informa de que {LEGAL.domain} y el juego Nidoria son titularidad de:
        </p>
        <ul>
          <li>Titular: {LEGAL.owner}</li>
          <li>NIF: {LEGAL.taxId}</li>
          <li>Domicilio: {LEGAL.address}</li>
          <li>Correo de contacto: {LEGAL.contactEmail}</li>
        </ul>
      </section>

      <section>
        <h2>Objeto</h2>
        <p>
          Nidoria es un juego de estrategia online y gratuito ambientado en un mundo de hormigas. El acceso a la web
          es libre; para jugar es necesario registrarse con un correo electrónico válido.
        </p>
      </section>

      <section>
        <h2>Condiciones de uso</h2>
        <p>Al usar el sitio y el juego, el usuario se compromete a:</p>
        <ul>
          <li>Facilitar datos veraces al registrarse y custodiar su contraseña.</li>
          <li>No usar programas automáticos, varias cuentas para beneficiarse a sí mismo ni fallos del juego para obtener ventaja.</li>
          <li>No intentar acceder a cuentas ajenas ni a partes del sistema no destinadas a los jugadores.</li>
          <li>Mantener un trato respetuoso con el resto de jugadores en nombres de usuario y cualquier contenido que publique.</li>
        </ul>
        <p>
          El titular puede suspender o eliminar cuentas que incumplan estas condiciones. El juego se ofrece tal cual,
          está en desarrollo y puede cambiar, reiniciarse o interrumpirse, incluido el progreso de las partidas.
        </p>
      </section>

      <section>
        <h2>Propiedad intelectual</h2>
        <p>
          Los textos, gráficos, código y demás contenidos de Nidoria pertenecen a su titular o se usan con licencia.
          No se permite su reproducción o explotación sin autorización.
        </p>
      </section>

      <section>
        <h2>Responsabilidad</h2>
        <p>
          El titular no se hace responsable de los daños derivados de interrupciones del servicio, errores técnicos o
          del uso indebido de la cuenta por parte de terceros cuando el usuario no haya custodiado sus credenciales.
        </p>
      </section>

      <section>
        <h2>Legislación aplicable</h2>
        <p>
          Estas condiciones se rigen por la legislación española. Para cualquier controversia, las partes se someten a
          los juzgados y tribunales que correspondan según la normativa de consumidores y usuarios.
        </p>
      </section>
    </LegalPage>
  )
}
