'use client';

import { ArrowDown, ArrowRight } from 'lucide-react';
import Image from 'next/image';

import { LinkButton } from '@/components/atoms/Button';
import { RevealText } from '@/components/atoms/RevealText';
import { ANCHORS } from '@/constants/routes.app';
import { HERO_FEATURE_ICONS, HERO_FEATURE_IDS } from '@/features/home/data/hero';
import { PARALLAX_ATTR, useParallax } from '@/hooks/animations';
import type { Dictionary } from '@/i18n';

type HeroDict = Dictionary['hero'];

/**
 * Hero (`TIPO 5`): tarjeta con el texto a la izquierda y la laptop con el
 * panel de gestión sobre un pedestal, a la derecha.
 *
 * En Figma el hero entero es una captura (`image 69`). De ahí sale solo la
 * laptop, recortada con una máscara a fondo transparente; todo lo demás —el
 * fondo, los arcos, el texto, los botones— está rearmado con los valores
 * medidos sobre la captura, así se adapta al ancho y se traduce.
 *
 * El nav va montado sobre esta tarjeta (es `fixed`), de ahí el padding
 * superior. Al scrollear, el texto y la laptop derivan a distinta velocidad
 * (ver `useParallax`).
 */
export function Hero({ dict }: { dict: HeroDict }) {
  const cardRef = useParallax<HTMLDivElement>();

  return (
    <section data-i18n-block className="px-gutter pt-hero-card-inset">
      <div
        ref={cardRef}
        className="relative isolate mx-auto flex w-full max-w-wide flex-col overflow-hidden rounded-media bg-hero-card xl:min-h-[45.75rem]"
      >
        {/*
          `xl:min-h-[45.75rem]`: los 700px de alto de la tarjeta en la captura,
          más lo que baja el nav en reposo (ver abajo). La laptop va anclada al
          borde inferior, así que este alto es el que la deja apoyada.

          `px-card-gutter` es el mismo padding que usa el nav: el texto queda a
          plomo con el logo, en cualquier ancho.

          `pt-[8.5rem]`: en el diseño la rayita ámbar queda 34px debajo del nav.
          Acá el nav en reposo baja un poco más que en la captura, así que el
          aire se mide desde el nav real y no desde el borde de la tarjeta.
        */}
        <div
          {...{ [PARALLAX_ATTR]: 'medium' }}
          className="relative z-10 flex flex-col px-card-gutter pb-10 pt-[8.5rem] xl:pb-16"
        >
          <span aria-hidden className="h-0.5 w-12 bg-accent-mark/80" />

          {/*
            Las separaciones de este bloque (`mt-*`) están medidas sobre la tinta
            en la captura, no sobre las cajas: rayita → eyebrow 56px, eyebrow →
            titular 33, titular → bajada 32, bajada → botones 32, botones →
            ítems 51.
          */}
          <p className="mt-[3.25rem] font-mono text-xsm uppercase leading-none text-body/75">
            {dict.eyebrow} <span className="text-accent-mark">{dict.eyebrowAccent}</span>
          </p>

          <HeroTitle title={dict.title} />

          {/* 30rem: el ancho en que la bajada corta en los mismos tres renglones que en el diseño. */}
          <p className="mt-3 max-w-[30rem] font-display text-lead leading-body text-body/75">
            {dict.subtitle}
          </p>

          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:gap-5">
            {/*
              El sólido va en Medium y no en Bold como el resto de los sólidos
              del sitio: medido en la captura, "Agendar una consulta" ocupa
              148px, que es Satoshi Medium a 15.

              Hover: pasa a transparente con el mismo borde que el de contorno
              de al lado, texto y flecha en tinta, y la flecha avanza un poco.
              El borde está siempre (transparente en reposo) para que el botón
              no cambie de tamaño al entrar el hover. El mismo cambio va en
              `focus-visible`, para teclado.
            */}
            <LinkButton
              href={ANCHORS.contacto}
              variant="solid"
              size="hero"
              className="group border border-transparent font-medium transition-[background-color,color,border-color,box-shadow,transform] hover:border-heading/25 hover:bg-transparent hover:text-heading hover:shadow-none focus-visible:border-heading/25 focus-visible:bg-transparent focus-visible:text-heading"
              trailingIcon={
                <ArrowRight
                  aria-hidden
                  className="size-4 text-accent-soft transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 group-hover:text-heading group-focus-visible:text-heading"
                />
              }
            >
              {dict.ctaPrimary}
            </LinkButton>
            {/* El de contorno va en Regular y con menos aire: 265px de ancho en la captura. */}
            <LinkButton
              href={ANCHORS.soluciones}
              variant="outline"
              size="hero"
              className="border border-heading/25 px-6 font-normal text-heading"
              trailingIcon={<ArrowDown aria-hidden className="size-4" />}
            >
              {dict.ctaSecondary}
            </LinkButton>
          </div>

          <ul className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-0 sm:divide-x sm:divide-heading/10">
            {HERO_FEATURE_IDS.map((id) => {
              const Icon = HERO_FEATURE_ICONS[id];
              return (
                <li key={id} className="flex items-center gap-4 sm:px-8 sm:py-1 sm:first:pl-0">
                  <Icon
                    aria-hidden
                    size={28}
                    strokeWidth={1.5}
                    className="shrink-0 text-accent-mark"
                  />
                  <span className="whitespace-pre-line font-display text-xsm leading-body text-heading">
                    {dict.features[id]}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <HeroVisual alt={dict.imageAlt} />
      </div>
    </section>
  );
}

/**
 * El titular en tres renglones fijos, como en el diseño, con dos tramos en
 * degradé: "a destrabar" en gris acero y "sus operaciones" de taupe a ámbar.
 *
 * Los cortes van con `<br>` y no por ancho: el diseño parte en lugares que no
 * coinciden con donde cortaría un `max-width`. El reveal por renglones respeta
 * los `<br>` y los `<span>` internos, así que el degradé sobrevive al corte.
 *
 * `immediate`: está sobre el fold, no hay scroll que esperar.
 */
function HeroTitle({ title }: { title: HeroDict['title'] }) {
  return (
    <RevealText
      as="h1"
      immediate
      className="mt-5 font-display text-fluid-hero font-bold leading-display text-heading"
    >
      {/* El espacio antes de cada `<br>` es para el texto plano (buscadores, copiar): sin él queda "PyMEsy". */}
      {title.line1} <br />
      {title.line2}{' '}
      <span className="bg-text-steel bg-clip-text text-transparent">{title.steel}</span> <br />
      <span className="bg-text-warm bg-clip-text text-transparent">{title.warm}</span>
    </RevealText>
  );
}

/**
 * Coordenadas de los arcos, en el marco de la laptop (842 × 617, el mismo
 * recorte de la captura que la imagen). Ajustados por mínimos cuadrados sobre
 * los trazos de la captura: un círculo grande que rodea la laptop y pasa por
 * detrás, y un segundo arco que nace bajo la base y baja hacia la izquierda.
 */
const ARCS = [
  { cx: 407.5, cy: 253.7, r: 219.3 },
  { cx: 249.1, cy: 767.6, r: 273.6 },
] as const;

/**
 * La laptop sobre el pedestal, con los arcos por detrás.
 *
 * Desde `xl` va anclada abajo a la derecha y el pedestal apoya en el borde de
 * la tarjeta, como en el diseño; mide el 62% del ancho de la tarjeta, que es
 * lo que ocupa el recorte en la captura (842 de 1356). Por debajo de `xl` no
 * entra al costado del texto sin pisarlo, así que baja: va después del texto,
 * pegada al borde derecho e inferior. El margen negativo de ese caso se come
 * el franja de arriba del recorte, que es transparente (solo lleva los arcos).
 *
 * La imagen es el recorte de la captura a su tamaño real, así que en pantallas
 * de alta densidad se ve apenas blanda. Si aparece el original, se reemplaza
 * `public/images/hero-laptop.png` (842 × 617, fondo transparente) y nada más.
 */
function HeroVisual({ alt }: { alt: string }) {
  return (
    <div
      {...{ [PARALLAX_ATTR]: 'subtle' }}
      className="relative -mt-8 aspect-[842/617] w-full self-end sm:-mt-24 sm:w-[80%] xl:absolute xl:bottom-0 xl:right-0 xl:mt-0 xl:w-[62%]"
    >
      <svg
        aria-hidden
        viewBox="0 0 842 617"
        fill="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        {ARCS.map((arc) => (
          <circle
            key={arc.r}
            {...arc}
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            className="stroke-white/60"
          />
        ))}
      </svg>
      <Image
        src="/images/hero-laptop.png"
        alt={alt}
        fill
        priority
        sizes="(min-width: 1280px) 62vw, (min-width: 640px) 80vw, 100vw"
        className="object-contain"
      />
    </div>
  );
}
