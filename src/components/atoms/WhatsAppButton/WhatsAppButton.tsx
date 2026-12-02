import { tokens } from '@/design-system';

import { WHATSAPP_LOGO } from './whatsappLogo';

type WhatsAppButtonProps = {
  href: string;
  /** Lo que lee un lector de pantalla: el botón no tiene texto visible. */
  label: string;
};

/** Hay un solo botón por página, así que el id del degradé no choca con nada. */
const GRADIENT_ID = 'whatsapp-logo-fill';

/**
 * Botón fijo de WhatsApp, abajo a la derecha, en todas las páginas.
 *
 * Es el logo oficial (pedido de Lucas): globo blanco, círculo verde en
 * degradé y auricular blanco, para que se reconozca sin leer nada. La sombra
 * es un `drop-shadow`, que sigue la silueta con la colita incluida.
 *
 * Es estático a propósito (pedido de Lucas): sin latidos ni rebotes, que en un
 * sitio sobrio se leen como publicidad.
 *
 * `z-40`: queda arriba del contenido y debajo del nav (`z-50`), así el menú
 * mobile abierto lo tapa en vez de quedar con el botón encima.
 */
export function WhatsAppButton({ href, label }: WhatsAppButtonProps) {
  const { whatsappDeep, whatsappLight } = tokens.color.accent;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-40 block size-14 rounded-pill drop-shadow-whatsapp focus-visible:shadow-focus focus-visible:outline-none sm:bottom-6 sm:right-6 sm:size-16"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="block size-full">
        <defs>
          {/* De abajo hacia arriba: el verde se aclara hacia arriba, como en el logo. */}
          <linearGradient id={GRADIENT_ID} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={whatsappDeep} />
            <stop offset="1" stopColor={whatsappLight} />
          </linearGradient>
        </defs>
        <path d={WHATSAPP_LOGO.bubble} className="fill-white" />
        <path d={WHATSAPP_LOGO.disc} fill={`url(#${GRADIENT_ID})`} />
        <path d={WHATSAPP_LOGO.handset} className="fill-white" />
      </svg>
    </a>
  );
}
