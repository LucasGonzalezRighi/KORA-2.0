import { WHATSAPP_GLYPH } from './whatsappGlyph';

type WhatsAppButtonProps = {
  href: string;
  /** Lo que lee un lector de pantalla: el botón no tiene texto visible. */
  label: string;
};

/**
 * Botón fijo de WhatsApp, abajo a la derecha, en todas las páginas.
 *
 * Es estático a propósito (pedido de Lucas): sin latidos ni rebotes, que en un
 * sitio sobrio se leen como publicidad. El verde es el de la marca de WhatsApp
 * para que se reconozca sin leer nada.
 *
 * `z-40`: queda arriba del contenido y debajo del nav (`z-50`), así el menú
 * mobile abierto lo tapa en vez de quedar con el botón encima.
 */
export function WhatsAppButton({ href, label }: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-pill bg-whatsapp text-on-inverse shadow-card-hover focus-visible:shadow-focus focus-visible:outline-none sm:bottom-6 sm:right-6"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-7">
        <path d={WHATSAPP_GLYPH.bubble} fill="currentColor" />
        <path d={WHATSAPP_GLYPH.handset} className="fill-whatsapp" />
      </svg>
    </a>
  );
}
