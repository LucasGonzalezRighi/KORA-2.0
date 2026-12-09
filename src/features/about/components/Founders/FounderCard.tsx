'use client';

import { Plus } from 'lucide-react';
import Image from 'next/image';

import { tokens } from '@/design-system';
import { flipPart, useFlipCard } from '@/hooks/animations';

import { FOUNDER_PHOTO, type Founder } from '../../data/founders';
import { LinkedInMark } from './LinkedInMark';

type FounderCardProps = {
  name: string;
  role: string;
  school: string;
  /** Descripción del dorso. */
  bio: string;
  /** Rótulo del dorso: "Cofundadora". */
  backLabel: string;
  founder: Founder;
  /** Texto accesible del link: "Ver el perfil de LinkedIn de". */
  linkedinLabel: string;
};

/**
 * Card de fundadora que se da vuelta (`useFlipCard`).
 *
 * **Frente**, como en el diseño: foto con esquinas redondeadas, nombre, la
 * fila `ROL • Universidad` en acero y el "in" de LinkedIn en ámbar. El borde es
 * de 3px, más grueso que el filete de las otras cards: son las únicas con foto
 * y el marco las separa del fondo. El "+" de la esquina avisa que hay algo
 * atrás; en touch es lo único que lo avisa.
 *
 * **Dorso**: el metal naranja del hero (`bg-metal-surface`) con letra blanca,
 * pedido de Lucas. El texto va abajo, sobre la parte cobre, que es donde el
 * blanco se lee bien.
 *
 * Las dos caras van apiladas en la misma celda de una grilla: la card mide lo
 * que mida la más alta y no hay alturas fijas.
 *
 * El link de LinkedIn accesible es el del dorso: el del frente queda fuera del
 * orden de tabulación, porque al pasar el cursor la card se da vuelta y nunca
 * se llega a clickear. Al llegar con Tab al del dorso, la card gira sola.
 */
export function FounderCard({
  name,
  role,
  school,
  bio,
  backLabel,
  founder,
  linkedinLabel,
}: FounderCardProps) {
  const ref = useFlipCard<HTMLElement>();
  const { photo, width, height, frame, linkedinUrl } = founder;

  return (
    <article ref={ref} className="h-full">
      <div {...flipPart('inner')} className="grid h-full [transform-style:preserve-3d]">
        <div className="flex flex-col gap-6 rounded-card-soft border-[3px] border-peach bg-surface p-9 shadow-card-rest [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [grid-area:1/1] sm:p-10">
          {/*
            La máscara. La foto adentro NO va con `object-cover`: en Figma cada
            una está ampliada y corrida a mano (ver `frame` en
            `data/founders.ts`), y un cover centrado mostraba el medio de la
            foto en vez de la cara.
          */}
          <div
            className="relative w-full overflow-hidden rounded-media"
            style={{ aspectRatio: `${FOUNDER_PHOTO.width} / ${FOUNDER_PHOTO.height}` }}
          >
            <Image
              src={photo}
              alt={name}
              width={width}
              height={height}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 55vw, 100vw"
              className="absolute h-auto max-w-none"
              style={{
                width: `${frame.scale * 100}%`,
                left: `${frame.x * 100}%`,
                top: `${frame.y * 100}%`,
              }}
            />
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-display text-xl font-black leading-relaxed tracking-tight text-heading">
              {name}
            </h3>

            {/*
              Una sola línea, como en el diseño. La fila mide ~267px y el
              interior de la card 269: por eso el gap es de 8px y no de 10, y no
              se permite el salto — si un idioma la alarga, prefiere asomar unos
              px en el padding antes que partir "UTN Buenos Aires" abajo.
            */}
            <p className="flex flex-nowrap items-center gap-x-2 whitespace-nowrap text-steel">
              <span className="font-display text-base font-bold uppercase leading-relaxed tracking-tight">
                {role}
              </span>
              <span aria-hidden className="size-[5px] shrink-0 rounded-full bg-steel" />
              <span className="font-display text-smd font-medium leading-relaxed tracking-tight">
                {school}
              </span>
            </p>

            <div className="mt-1 flex items-center justify-between">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                tabIndex={-1}
                aria-hidden
                className="inline-flex w-fit text-accent-bright"
              >
                <LinkedInMark className="h-7 w-auto" />
              </a>
              <span
                aria-hidden
                className="inline-flex size-8 items-center justify-center rounded-pill border border-peach text-accent"
              >
                <Plus className="size-4" strokeWidth={2.25} />
              </span>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-end gap-4 overflow-hidden rounded-card-soft border-[3px] border-transparent bg-metal-surface p-9 text-on-inverse shadow-metal [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [grid-area:1/1] [transform:rotateY(180deg)] sm:p-10">
          {/* Grano de película, como el fondo del hero: es lo que hace que el degradé se lea como metal y no como plástico. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: tokens.textures.grain,
              backgroundSize: tokens.textures.grainSize,
              opacity: tokens.textures.grainOpacityHero,
            }}
          />
          <span
            {...flipPart('sheen')}
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-metal-sheen opacity-0"
          />
          <span
            aria-hidden
            className="absolute left-9 top-9 block size-[11px] bg-on-inverse-warm sm:left-10 sm:top-10"
          />

          <p
            {...flipPart('item')}
            className="relative font-display text-sm font-bold uppercase tracking-wide text-on-inverse/85"
          >
            {backLabel}
          </p>
          <p
            {...flipPart('item')}
            aria-hidden
            className="relative font-display text-xl font-black leading-snug tracking-tight"
          >
            {name}
          </p>
          <span
            {...flipPart('item')}
            aria-hidden
            className="relative block h-0.5 w-[71px] bg-on-inverse/45"
          />
          <p
            {...flipPart('item')}
            className="relative font-display text-md font-medium leading-body tracking-tight text-on-inverse/90"
          >
            {bio}
          </p>
          <a
            {...flipPart('item')}
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${linkedinLabel} ${name}`}
            className="relative mt-2 inline-flex w-fit rounded-sm text-on-inverse/85 transition-colors duration-200 ease-out hover:text-on-inverse focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-inverse"
          >
            <LinkedInMark className="h-7 w-auto" />
          </a>
        </div>
      </div>
    </article>
  );
}
