/**
 * Datos del responsable que aparecen en las páginas legales.
 *
 * PENDIENTE: completar antes del lanzamiento. Mientras un valor empiece por
 * "[", la página lo muestra tal cual para que se vea que falta.
 */
export const LEGAL = {
  /** Nombre y apellidos (o razón social) del titular. */
  owner: "[Nombre y apellidos del titular]",
  /** NIF/NIE del titular (obligatorio en el aviso legal, LSSI art. 10). */
  taxId: "[NIF]",
  /** Domicilio a efectos de notificaciones. */
  address: "[Domicilio]",
  /** Correo de contacto para consultas y ejercicio de derechos RGPD. */
  contactEmail: "[correo de contacto]",
  /** Dominio público del juego. */
  domain: "nidoria.org",
  /** Proveedor del servidor donde se alojan la web, la API y la base de datos. */
  hostingProvider: "[proveedor de hosting y país]",
  /** Proveedor de envío de correos (verificación y recuperación de contraseña). */
  emailProvider: "[proveedor de correo SMTP]",
  /** Fecha de la última actualización de los textos. */
  lastUpdated: "8 de diciembre de 2026",
} as const
