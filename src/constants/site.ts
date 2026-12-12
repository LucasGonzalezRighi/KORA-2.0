/**
 * Datos de contacto de la marca. El mail y el WhatsApp los actualizó Kora
 * (2026-12-12): el WhatsApp es la cuenta empresarial, y el mail es provisorio
 * hasta tener casillas con el dominio.
 */
export const CONTACT_INFO = {
  email: 'kora.advisory@gmail.com',
  linkedin: 'linkedin.com/kora',
  linkedinUrl: 'https://linkedin.com/company/kora',
  location: 'Buenos Aires, Argentina',
  /** WhatsApp empresarial de Kora: botón flotante, "Quiero optimizar" y la línea de Contacto. */
  whatsapp: '+54 9 11 7763-4530',
  whatsappUrl: 'https://wa.me/5491177634530',
} as const;

export const SITE = {
  name: 'Kora Advisory',
  /** Desde dónde publica Kora: define la fecha de una nota publicada. */
  timeZone: 'America/Argentina/Buenos_Aires',
} as const;
