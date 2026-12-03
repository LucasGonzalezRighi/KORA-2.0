'use client';

import { ArrowDown, ArrowRight } from 'lucide-react';

import { LinkButton } from '@/components/atoms/Button';
import { LivingGradient } from '@/components/atoms/LivingGradient';
import { RevealText } from '@/components/atoms/RevealText';
import { ANCHORS } from '@/constants/routes.app';
import type { Dictionary } from '@/i18n';

type HeroDict = Dictionary['hero'];

/**
 * Hero de la home: pantalla completa, con el titular, la bajada y los dos
 * botones centrados sobre un fondo animado crema y naranja.
 *
 * Reemplaza al hero de `TIPO 5` (la tarjeta con la laptop). Lo pidió Lucas
 * tomando dos referencias: la composición centrada con un arco de horizonte
 * abajo ("Build smarter tools") y el fondo de manchas en movimiento con grano
 * ("Living gradients"), llevado a la paleta de Kora.
 *
 * Capas, de atrás hacia adelante:
 * 1. `bg-hero-fallback`: el mismo degradé en CSS, por si no hay WebGL.
 * 2. `LivingGradient`: el fondo animado, metálico, y el grano.
 * 3. El texto.
 * 4. El arco de "amanecer" (`.hero-horizon-arc`): la banda de naranja
 *    metálico a blanco. Adentro del arco el hero es transparente
 *    (`.hero-horizon-surface` le recorta el círculo) y se ve la página; por
 *    eso la banda va afuera del `<section>`, en el contenedor, y no adentro.
 *
 * `pt-hero-clearance`: el contenido va centrado en la pantalla, pero nunca
 * debajo del nav en reposo, que va arriba de todo (`fixed`).
 */
export function Hero({ dict }: { dict: HeroDict }) {
  return (
    <div className="hero-horizon relative isolate overflow-hidden">
      <section
        data-i18n-block
        className="hero-horizon-surface relative isolate flex min-h-svh flex-col items-center justify-center bg-hero-fallback px-gutter pt-hero-clearance text-center"
      >
        <LivingGradient className="absolute inset-0 -z-10" />

        <HeroContent dict={dict} />
      </section>

      <span aria-hidden className="hero-horizon-arc" />
    </div>
  );
}

function HeroContent({ dict }: { dict: HeroDict }) {
  return (
    <>
      <HeroTitle title={dict.title} />

      {/* 40rem: en desktop la bajada entra en dos renglones, que es lo que deja al hero entero en una notebook. */}
      <p className="mt-6 max-w-[40rem] font-display text-lead leading-body text-body/80">
        {dict.subtitle}
      </p>

      {/* 36px + 3: Lucas pidió los botones 3px más abajo. */}
      <div className="mt-[calc(2.25rem+3px)] flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-5">
        {/*
          El sólido va en Medium y no en Bold como el resto de los sólidos del
          sitio, como en el hero de `TIPO 5`.

          Hover: pasa a transparente con el mismo borde que el de contorno de
          al lado, texto y flecha en tinta, y la flecha avanza un poco. El borde
          está siempre (transparente en reposo) para que el botón no cambie de
          tamaño al entrar el hover. El mismo cambio va en `focus-visible`.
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
        <LinkButton
          href={ANCHORS.soluciones}
          variant="outline"
          size="hero"
          className="border border-heading/25 bg-canvas/40 px-6 font-normal text-heading backdrop-blur-sm"
          trailingIcon={<ArrowDown aria-hidden className="size-4" />}
        >
          {dict.ctaSecondary}
        </LinkButton>
      </div>
    </>
  );
}

/**
 * El titular en tres renglones fijos, con dos tramos en degradé: "a destrabar"
 * en gris acero y "sus operaciones" de taupe a ámbar.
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
      className="font-display text-fluid-hero font-bold leading-display text-heading"
    >
      {/* El espacio antes de cada `<br>` es para el texto plano (buscadores, copiar): sin él queda "PyMEsy". */}
      {title.line1} <br />
      {title.line2}{' '}
      <span className="bg-text-steel bg-clip-text text-transparent">{title.steel}</span> <br />
      <span className="bg-text-warm bg-clip-text text-transparent">{title.warm}</span>
    </RevealText>
  );
}
