'use client';

import type { CSSProperties } from 'react';

import { Container } from '@/components/atoms/Container';
import { RevealText } from '@/components/atoms/RevealText';
import { Section } from '@/components/atoms/Section';
import {
  COMPARISON_ICONS,
  COMPARISON_ROW_IDS,
  type ComparisonRowId,
} from '@/features/home/data/comparison';
import type { Dictionary } from '@/i18n';
import { REVEAL_ITEM_CLASS, useScrollReveal } from '@/hooks/animations';
import { cn } from '@/utils/cn';

import { signalPart, useSignalFlow } from './useSignalFlow';

/**
 * Columnas de cada fila: "hoy" | flecha | "con Kora", en espejo.
 *
 * La tabla mide `max-w-comparison` (896px), centrada. Iba al ancho de todo el
 * contenido (1220) y Kora pidió juntar las columnas. Los dos lados son `1fr`,
 * así la flecha cae justo en el medio, y las
 * dos columnas miden lo mismo (`w-52`): "hoy" apoyada en el borde izquierdo,
 * "con Kora" en el derecho. Así queda el mismo aire entre "hoy" y la flecha
 * que entre la flecha y "con Kora". Dentro de cada columna todo va alineado a
 * la izquierda, para que los íconos queden en fila.
 *
 * `w-52` (208px) es lo que entra el renglón más largo de los tres idiomas
 * ("Sistemas descoordenados", 201px con su ícono). En móvil no hay lugar para
 * dos columnas así y "con Kora" vuelve a pegarse a la flecha.
 *
 * `TODAY_INSET`: el espejo exacto se veía con más aire del lado de "hoy". Del
 * lado de "con Kora" el aire termina en una línea recta (los tiles); del lado
 * de "hoy", en textos de largo dispar ("Excel", "WhatsApp") que no llenan la
 * columna. Medido a 1440: 448px de aire promedio contra 388. Correr "hoy" 56px
 * hacia la flecha lo empareja.
 *
 * Encima de eso, las dos columnas van 2px más cerca de la flecha (pedido de
 * Lucas): "hoy" 58px en vez de 56, y "con Kora" 2px adentro del borde derecho.
 */
const ROW_GRID = 'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center';
const TODAY_INSET = 'sm:ml-[3.625rem]';
const TODAY_CELL = cn('flex items-center gap-3 pr-2 sm:w-52 sm:gap-6 sm:pr-0', TODAY_INSET);
const KORA_CELL = 'flex items-center gap-3 pl-2 sm:ml-auto sm:mr-0.5 sm:w-52 sm:gap-5 sm:pl-0';

/** Ancho de la flecha (28px en el diseño): lo comparten la flecha y el hueco del encabezado. */
const ARROW_WIDTH = 'w-5 sm:w-7';

type ComparisonDict = Dictionary['comparison'];

/**
 * Los dos halos durazno del diseño, medidos sobre la captura de 1045 × 586.
 *
 * Las posiciones son el **centro** de cada óvalo, relativas al bloque de la
 * tabla; en vertical, desde la rayita ámbar, que en la captura está 30px abajo
 * del borde. Uno va a media altura a la izquierda; el otro es una franja alta a
 * la derecha, más intensa abajo: en el render tiñe ese borde de punta a punta.
 *
 * En horizontal guardan la distancia que tenían en la captura respecto de la
 * tabla (~214px por fuera de cada borde): con la tabla a 1220px, eso es
 * ±824px del medio. `min(…, 50vw)` los frena en el borde de la pantalla cuando
 * no entran, así siguen asomando por los márgenes y nunca quedan debajo del
 * texto. Va contra `vw` y no contra `%` porque el `%` es del bloque de la
 * tabla, no de la ventana; el bloque está centrado, así que su medio es el de
 * la pantalla.
 */
const GLOW_REACH = 'min(51.5rem, 50vw)';

const GLOWS: readonly CSSProperties[] = [
  {
    left: `calc(50% - ${GLOW_REACH})`,
    top: '11.25rem',
    width: '31.25rem',
    height: '33.75rem',
    // El izquierdo cae sobre crema limpio: con el ~68% del render alcanza.
    opacity: 0.85,
  },
  { left: `calc(50% + ${GLOW_REACH})`, top: '21.25rem', width: '35rem', height: '75rem' },
];

/**
 * "Una forma más simple de trabajar": cómo se trabaja hoy y en qué se
 * convierte con Kora, fila por fila.
 *
 * En `TIPO 5` es una captura pegada (`image 67`, 1045 × 586): los tamaños, los
 * colores y el espaciado están medidos sobre el render a 1:1 del frame.
 */
export function Comparison({ dict }: { dict: ComparisonDict }) {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const listRef = useSignalFlow<HTMLUListElement>();

  /*
    `pt-8`: la sección va pegada a "Tu próximo paso", que ya cierra con su
    propio aire. En el diseño hay ~105px entre el botón "Contactanos" y la
    rayita ámbar: 72 de esa sección más estos 32. `pb-12` deja ~190px hasta
    el eyebrow del blog, como en `TIPO 5`.

    `overflow-x-clip`: el halo derecho pasa el borde de la pantalla en 1440.
    `clip` y no `hidden` para no convertir la sección en contenedor de scroll:
    en vertical los halos tienen que poder desbordar y fundirse con el blog.
  */
  return (
    <Section tight className="overflow-x-clip pb-12 pt-8">
      <Container>
        <div className="relative mx-auto max-w-comparison">
          {GLOWS.map((style, index) => (
            <span
              key={index}
              aria-hidden
              style={style}
              className="pointer-events-none absolute -z-10 -translate-x-1/2 -translate-y-1/2 bg-glow-peach-spot"
            />
          ))}

          <div ref={headerRef} className="flex flex-col">
            <div className="flex flex-col items-center gap-4 text-center">
              <span aria-hidden className={cn(REVEAL_ITEM_CLASS, 'h-0.5 w-9 bg-accent-mark/80')} />

              <p className={cn(REVEAL_ITEM_CLASS, 'font-mono text-2xs uppercase text-muted')}>
                {dict.eyebrow}
              </p>

              {/*
                Mismo estilo que los titulares de sección de arriba ("Distintas
                formas de intervenir", "Sistemas que trabajan solos"): tamaño,
                peso Medium y tracking. Pedido de Lucas; en la captura de
                `TIPO 5` medía 30px y en Bold.
              */}
              <RevealText
                as="h2"
                className="font-display text-fluid-section font-medium leading-snug tracking-tight text-heading"
              >
                {dict.title}
              </RevealText>
            </div>

            <div
              className={cn(
                REVEAL_ITEM_CLASS,
                ROW_GRID,
                'mt-8 font-display text-lg font-bold leading-relaxed text-heading',
              )}
            >
              <p className={TODAY_INSET}>{dict.todayLabel}</p>
              <span aria-hidden className={ARROW_WIDTH} />
              <p className={KORA_CELL}>{dict.koraLabel}</p>
            </div>
          </div>

          <ul
            ref={listRef}
            aria-label={dict.listLabel}
            className="mt-2 divide-y divide-hairline-faint"
          >
            {COMPARISON_ROW_IDS.map((id) => (
              <ComparisonRow key={id} id={id} dict={dict} />
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

function ComparisonRow({ id, dict }: { id: ComparisonRowId; dict: ComparisonDict }) {
  const { today: TodayIcon, kora: KoraIcon } = COMPARISON_ICONS[id];
  const copy = dict.rows[id];

  return (
    <li
      {...signalPart('row')}
      className={cn(
        ROW_GRID,
        'min-h-12 py-2 font-display text-xsm font-medium leading-snug text-heading',
      )}
    >
      <span {...signalPart('today')} className={TODAY_CELL}>
        <TodayIcon aria-hidden size={24} strokeWidth={1.5} className="shrink-0" />
        <span>{copy.today}</span>
      </span>

      <span className="sr-only">{dict.transitionLabel}</span>
      <SignalArrow />

      <span className={KORA_CELL}>
        <span
          {...signalPart('tile')}
          className="relative flex size-8 shrink-0 items-center justify-center rounded-tile-sm bg-tile text-accent"
        >
          {/* El halo que se enciende cuando llega la señal. */}
          <span
            {...signalPart('glow')}
            aria-hidden
            className="absolute -inset-1 rounded-md bg-accent-mark/30 opacity-0 blur-sm"
          />
          <KoraIcon aria-hidden size={20} strokeWidth={1.5} className="relative" />
        </span>
        <span {...signalPart('kora')}>{copy.kora}</span>
      </span>
    </li>
  );
}

/**
 * Flecha larga y fina, con la señal que la recorre: va sola en la columna
 * del medio de la fila.
 *
 * Es HTML y no un SVG entero para que la línea se pueda dibujar con `scaleX`
 * (solo `transform`, sin tocar el trazo). El pulso vive dentro de una pista
 * con `overflow: hidden`: viaja de punta a punta corriendo su envoltorio
 * entero, y lo que sale de la pista no se ve.
 */
function SignalArrow() {
  return (
    <span aria-hidden className={cn('flex items-center', ARROW_WIDTH)}>
      <span className="relative h-2 flex-1 overflow-hidden">
        <span
          {...signalPart('line')}
          className="absolute inset-x-0 top-1/2 h-px origin-left bg-connector"
        />
        <span {...signalPart('pulse')} className="absolute inset-0 opacity-0">
          <span className="absolute right-0 top-1/2 h-0.5 w-4 -translate-y-1/2 rounded-full bg-gradient-to-r from-accent-mark/0 to-accent-mark" />
        </span>
      </span>

      <svg
        {...signalPart('head')}
        viewBox="0 0 6 10"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="-ml-1 h-2.5 w-1.5 shrink-0 text-connector"
      >
        <path d="M1 1l4 4-4 4" />
      </svg>
    </span>
  );
}
