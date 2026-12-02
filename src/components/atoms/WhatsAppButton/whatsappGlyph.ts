/**
 * El logo de WhatsApp en dos trazos, sobre una grilla de 24 × 24: el globo de
 * diálogo y el auricular de adentro.
 *
 * Está dibujado a mano porque `lucide-react` no trae logos de marcas, y en
 * trazo, para que combine con los demás íconos: lo usa la fila "WhatsApp" de
 * "Hoy → Con Kora". El botón flotante lleva el logo oficial a color
 * (`whatsappLogo.ts`).
 */
export const WHATSAPP_GLYPH = {
  bubble: 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z',
  handset:
    'M9.5 8.6c.3-.3.8-.3 1 .1l.7 1.4c.2.3.1.7-.2.9l-.5.4a6 6 0 0 0 2.7 2.7l.4-.5c.2-.3.6-.4.9-.2l1.4.7c.4.2.4.7.1 1l-.6.6c-.6.6-1.6.7-2.4.3a9.5 9.5 0 0 1-4.1-4.1c-.4-.8-.3-1.8.3-2.4z',
} as const;
