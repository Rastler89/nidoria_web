import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/legal-page"
import { LEGAL } from "@/lib/legal"

export const metadata: Metadata = { title: "Política de privacidad · Nidoria" }

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad">
      <section>
        <h2>Responsable del tratamiento</h2>
        <ul>
          <li>Responsable: {LEGAL.owner} (NIF {LEGAL.taxId})</li>
          <li>Domicilio: {LEGAL.address}</li>
          <li>Contacto: {LEGAL.contactEmail}</li>
        </ul>
      </section>

      <section>
        <h2>Qué datos tratamos</h2>
        <ul>
          <li><strong>Datos de cuenta:</strong> nombre de usuario, correo electrónico y contraseña (guardada cifrada con un hash, nunca en claro).</li>
          <li><strong>Datos de juego:</strong> tu colonia, recursos, progreso, ranking, títulos e informes de combate.</li>
          <li><strong>Datos técnicos:</strong> fecha del último acceso y registros del servidor (peticiones, errores y su hora) necesarios para mantener el servicio y su seguridad.</li>
          <li><strong>Prerregistro:</strong> si te apuntaste antes del lanzamiento, tu correo electrónico.</li>
        </ul>
        <p>No tratamos datos de pago ni categorías especiales de datos. Nidoria no está dirigido a menores de 14 años.</p>
      </section>

      <section>
        <h2>Para qué y con qué base legal</h2>
        <table>
          <thead>
            <tr><th>Finalidad</th><th>Base legal (RGPD art. 6)</th></tr>
          </thead>
          <tbody>
            <tr><td>Crear y gestionar tu cuenta y permitirte jugar</td><td>Ejecución del contrato (condiciones de uso)</td></tr>
            <tr><td>Enviarte los correos de verificación y de recuperación de contraseña</td><td>Ejecución del contrato</td></tr>
            <tr><td>Mostrar tu nombre de usuario y posición en el ranking público</td><td>Ejecución del contrato</td></tr>
            <tr><td>Proteger el servicio frente a abusos (p. ej. límite de intentos de acceso) y detectar trampas</td><td>Interés legítimo</td></tr>
            <tr><td>Avisarte del lanzamiento si te prerregistraste</td><td>Consentimiento</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Cuánto tiempo los conservamos</h2>
        <p>
          Mientras mantengas tu cuenta. Si pides su eliminación, borraremos tus datos en un plazo máximo de 30 días,
          salvo los que debamos conservar por obligación legal. Los registros técnicos del servidor se conservan como
          máximo 90 días.
        </p>
      </section>

      <section>
        <h2>Con quién los compartimos</h2>
        <p>No vendemos ni cedemos tus datos. Solo acceden a ellos los proveedores que necesitamos para prestar el servicio, como encargados del tratamiento:</p>
        <ul>
          <li>Alojamiento de la web, la API y la base de datos: {LEGAL.hostingProvider}.</li>
          <li>Envío de correos: {LEGAL.emailProvider}.</li>
        </ul>
        <p>Si alguno de ellos estuviera fuera del Espacio Económico Europeo, la transferencia se ampara en las garantías previstas en el RGPD.</p>
      </section>

      <section>
        <h2>Tus derechos</h2>
        <p>
          Puedes pedir acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad de tus
          datos, y retirar tu consentimiento en cualquier momento, escribiendo a {LEGAL.contactEmail}. Si crees que no
          hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos
          (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>).
        </p>
      </section>

      <section>
        <h2>Seguridad</h2>
        <p>
          Las contraseñas se guardan con hash, las comunicaciones van cifradas (HTTPS) y el acceso a la administración
          está restringido. Aun así, ningún sistema es infalible: usa una contraseña que no uses en otros sitios.
        </p>
      </section>
    </LegalPage>
  )
}
