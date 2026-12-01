'use client';

import { SEQUENCE_PROGRESS_VAR } from '@/hooks/animations/sequenceParts';
import { cn } from '@/utils/cn';

export type SequenceIndexItem = {
  readonly id: string;
  readonly label: string;
};

type SequenceIndexProps = {
  items: readonly SequenceIndexItem[];
  activeIndex: number;
};

/**
 * Índice persistente de la secuencia de unidades.
 *
 * No se anima con las unidades: se queda fijo y solo se mueve el marcador. Es
 * lo que hace que la sección se lea como *un sistema con estado* y no como tres
 * diapositivas — la referencia queda quieta mientras el contenido cambia.
 *
 * La barra de progreso es la señal de "esto lo maneja tu scroll": sin ella, que
 * la sección quede fija se siente como si la página se hubiera trabado.
 *
 * Su transición es corta y lineal a propósito. El scroll ya viene suavizado por
 * el `scrub` de la secuencia; una transición larga acá se **suma** a esa demora
 * en vez de reemplazarla, y el riel termina llegando notoriamente después del
 * dedo.
 *
 * El avance lo escribe la secuencia en una variable CSS (`SEQUENCE_PROGRESS_VAR`)
 * y la barra lo toma con `scaleY`: ni React ni el layout se enteran de cada
 * cuadro del scroll.
 *
 * **Solo existe en desktop.** En mobile no hay secuencia —las tres unidades van
 * apiladas— y un índice quieto con "Consultoría" siempre marcada confundía;
 * además, sin el escenario fijo, quedaba encimado con el titular. Ahí cada
 * unidad lleva su propio rótulo (ver `BusinessUnitBlock`).
 */
export function SequenceIndex({ items, activeIndex }: SequenceIndexProps) {
  return (
    <div className="hidden gap-5 lg:flex">
      {/* Riel de progreso. */}
      <div aria-hidden className="bg-hairline relative w-px shrink-0 overflow-hidden">
        <span
          className="absolute inset-0 block origin-top bg-accent transition-transform duration-75 ease-linear"
          style={{ transform: `scaleY(var(${SEQUENCE_PROGRESS_VAR}, 0))` }}
        />
      </div>

      {/*
        Los tres ítems se reparten de punta a punta del riel, no se agrupan al
        medio.

        Medido sobre el diseño: quedan a 180px entre centros, que es lo que sale
        de repartir tres entradas en los 24rem de alto del escenario. Agruparlos
        al centro con un gap fijo los dejaba a 64px, apelmazados, con el riel
        vacío arriba y abajo — se leía como un bloque de texto y no como tres
        destinos a lo largo de un recorrido.

        El `gap-6` queda como piso: si el contenedor se achica, el reparto deja
        de estirar y ese es el mínimo que se respeta.
      */}
      <ol className="flex flex-col justify-between gap-6">
        {items.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <li key={item.id} className="flex items-center gap-4">
              <span
                aria-hidden
                className={cn(
                  'block size-[13px] shrink-0 transition-all duration-300 ease-out',
                  isActive ? 'scale-100 bg-accent' : 'bg-hairline scale-75',
                )}
              />
              {/*
                `whitespace-nowrap`: "SOLUCIONES DIGITALES" pide 179px (en
                negrita, cuando está activa, algo más) y la columna deja 174.
                Sin cortar, desborda unos píxeles sobre el aire de 64px que la
                separa del contenido, en vez de partirse en dos renglones.
              */}
              <span
                className={cn(
                  'whitespace-nowrap font-display text-base uppercase tracking-tight transition-colors duration-300 ease-out',
                  isActive ? 'font-bold text-heading' : 'font-medium text-body/60',
                )}
              >
                {item.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
