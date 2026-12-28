import { Container } from '@/components/atoms/Container';
import type { Dictionary } from '@/i18n';

/**
 * Pie de las páginas del blog, como en el diseño "Blog kora.": la marca a la
 * izquierda y la bajada a la derecha, atenuadas, sobre una línea fina.
 *
 * La línea va en el mismo elemento que el `px-gutter`, así que corre por todo
 * el ancho del contenedor (1240) y el texto queda 48px adentro: igual que el
 * diseño.
 *
 * El botón fijo de WhatsApp (abajo a la derecha) no está en el diseño y tapaba
 * la bajada al llegar al final de la página:
 * - en mobile los dos textos van uno abajo del otro, a la izquierda (como el
 *   diseño cuando no entran en una fila), lejos del botón;
 * - en una fila, hasta que el contenido le deja lugar al botón (1144 + 2 × 88
 *   = 1320px), el pie suma aire abajo para que la bajada quede por encima.
 */
export function BlogFooter({ dict }: { dict: Dictionary['blogPage']['footer'] }) {
  return (
    <Container
      as="footer"
      width="blog"
      className="flex flex-col gap-1 border-t border-hairline-soft pb-14 pt-10 font-reading text-sm text-heading/60 sm:flex-row sm:justify-between sm:gap-6 sm:max-[82.5rem]:pb-28"
    >
      <span>{dict.brand}</span>
      <span>{dict.tagline}</span>
    </Container>
  );
}
