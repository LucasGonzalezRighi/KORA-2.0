import { ArrowRight } from 'lucide-react';

import { LinkButton } from '@/components/atoms/Button';
import { BulletItem } from '@/components/molecules/BulletItem';
import { stepPart } from '@/hooks/animations/sequenceParts';

type BusinessUnitBlockProps = {
  /** Nombre de la unidad ("Consultoría"). Solo se ve en mobile; ver abajo. */
  label: string;
  title: string;
  description: string;
  bullets: readonly string[];
  href: string;
  ctaLabel: string;
  /** El CTA sale del sitio (WhatsApp): abre en otra pestaña. */
  external?: boolean;
};

/**
 * El contenido de una unidad de negocio: título, regla, descripción, bullets y
 * CTA.
 *
 * Cada parte lleva su atributo `data-step-*` para que la secuencia pueda
 * animarlas por separado. El índice de unidades **no** vive acá: es persistente
 * y lo renderiza `SequenceIndex` una sola vez, porque un índice que se
 * desvanece y reaparece en cada cambio se ve sucio.
 *
 * En mobile ese índice no está (no hay secuencia, las unidades van apiladas),
 * así que cada unidad lleva su nombre arriba del título, con el mismo
 * cuadradito del índice.
 */
export function BusinessUnitBlock({
  label,
  title,
  description,
  bullets,
  href,
  ctaLabel,
  external = false,
}: BusinessUnitBlockProps) {
  return (
    /*
      Bullets en 22rem (352px): el renglón más largo de los tres idiomas es
      "Integrated management dashboards", que pide 344 con su ícono. Con 25
      sobraba una franja vacía a la derecha y el bloque entero se veía corrido a
      la izquierda; con 20 ese renglón se partía en dos.
    */
    <div className="grid gap-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,22rem)] lg:gap-20">
      {/*
        `lg:pt-16`: en desktop el título y la bajada bajan 64px (pedido de
        Lucas) y quedan centrados con el índice de la izquierda, a la altura
        de la unidad del medio. Arriba de todo arrancaban a la par de la
        primera. Los bullets quedan donde estaban. Entra en el escenario de la
        secuencia (24rem): 64 + ~250 de texto.
      */}
      <div className="flex flex-col gap-6 lg:pt-16">
        <p className="flex items-center gap-3 font-display text-sm font-bold uppercase tracking-tight text-heading lg:hidden">
          <span aria-hidden className="block size-[11px] shrink-0 bg-accent" />
          {label}
        </p>
        <h3
          {...stepPart('title')}
          className="font-display text-fluid-unit font-medium leading-tight tracking-tighter text-heading"
        >
          {title}
        </h3>
        <span
          {...stepPart('rule')}
          aria-hidden
          className="block h-0.5 w-[71px] origin-left bg-accent"
        />
        <p
          {...stepPart('body')}
          className="font-display text-md font-medium leading-body tracking-tight text-body"
        >
          {description}
        </p>
      </div>

      <div className="flex flex-col items-start gap-8">
        <ul {...stepPart('bullets')} className="flex flex-col gap-6">
          {bullets.map((bullet) => (
            <BulletItem key={bullet}>{bullet}</BulletItem>
          ))}
        </ul>

        <div {...stepPart('cta')}>
          <LinkButton
            href={href}
            variant="outline"
            size="lg"
            trailingIcon={<ArrowRight aria-hidden className="size-5" />}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {ctaLabel}
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
