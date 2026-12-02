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
 * Hero (`TIPO 5`): tarjeta con el texto a la izquierda y, a la derecha, el
 * pedestal. La laptop que iba encima se sacó hasta que llegue la foto
 * definitiva; el espacio queda vacío a propósito.
 *
 * En Figma el hero entero es una captura (`image 69`). De ahí sale solo el
 * pedestal, recortado a fondo transparente; todo lo demás —el fondo
 * difuminado, el texto, los botones— está rearmado con los valores medidos
 * sobre la captura, así se adapta al ancho y se traduce.
 *
 * El nav va montado sobre esta tarjeta (es `fixed`), de ahí el padding
 * superior. Al scrollear, el texto y el pedestal derivan a distinta velocidad
 * (ver `useParallax`).
 */
export function Hero({ dict }: { dict: HeroDict }) {
  const cardRef = useParallax<HTMLDivElement>();

  return (
    /*
      `hero-fit`: en pantallas bajas el hero entero se achica con un `zoom`
      para que la tarjeta entre completa (ver `heroFit` en los tokens). El nav
      lleva la misma clase mientras está en reposo sobre la tarjeta, así el
      logo sigue a plomo con el texto.
    */
    <section data-i18n-block className="hero-fit px-gutter pt-hero-card-inset">
      <div
        ref={cardRef}
        className="relative isolate mx-auto flex w-full max-w-wide flex-col overflow-hidden rounded-media bg-hero-card xl:min-h-hero-card"
      >
        {/*
          `xl:min-h-hero-card`: los 700px de alto de la tarjeta en la captura,
          más lo que baja el nav en reposo (ver abajo). El pedestal va anclado
          al borde inferior, así que este alto es el que lo deja apoyado.

          `px-card-gutter` es el mismo padding que usa el nav: el texto queda a
          plomo con el logo, en cualquier ancho.

          `pt-hero-content-top`: el aire hasta la rayita ámbar se mide desde el
          nav real y no desde el borde de la tarjeta, con el mismo token que
          decide cuánto baja el nav: si el nav sube, el contenido sube con él.
        */}
        <div
          {...{ [PARALLAX_ATTR]: 'medium' }}
          className="relative z-10 flex flex-col px-card-gutter pb-10 pt-hero-content-top xl:pb-16"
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

        <HeroPedestal />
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
 * El pedestal, sin la laptop: el lado derecho de la tarjeta queda vacío hasta
 * que llegue la foto definitiva del hero (pedido de Lucas).
 *
 * Es el mismo recorte de la captura de `TIPO 5` con la laptop borrada, en el
 * mismo lienzo (1032 × 756, fondo transparente), así que el pedestal queda
 * exactamente donde estaba: anclado abajo a la derecha, al 62% del ancho de la
 * tarjeta (lo que ocupaba el recorte en la captura, 842 de 1356). Es
 * decorativo, por eso `alt=""`.
 *
 * Solo desde `xl`. Por debajo la imagen bajaba abajo del texto, y sin la
 * laptop quedaba un pedestal suelto en medio de un espacio vacío.
 *
 * Para poner la foto definitiva: reemplazar la imagen, ajustar el `aspect` y,
 * si tiene contenido, devolverle un `alt` desde el diccionario (`hero`).
 */
function HeroPedestal() {
  return (
    <div
      {...{ [PARALLAX_ATTR]: 'subtle' }}
      aria-hidden
      className="absolute bottom-0 right-0 hidden aspect-[1032/756] w-[62%] xl:block"
    >
      <Image
        src="/images/hero-pedestal.png"
        alt=""
        fill
        priority
        sizes="62vw"
        className="object-contain"
      />
    </div>
  );
}
