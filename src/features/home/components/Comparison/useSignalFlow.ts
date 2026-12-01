'use client';

import { useRef } from 'react';

import { tokens } from '@/design-system';
import {
  MOTION_CONDITIONS,
  type MotionConditions,
  PLAY_ONCE,
  ScrollTrigger,
  gsap,
  motionIsReduced,
  useGSAP,
} from '@/hooks/animations/gsap';

/**
 * Atributos que marcan las piezas de cada fila de "Hoy → Con Kora".
 *
 * Igual que en la secuencia de soluciones, **el estado por defecto es el
 * legible**: todo se anima con `from`, así que si GSAP no corre la tabla queda
 * entera y quieta. Lo único que arranca oculto es decorativo (el pulso y el
 * halo del tile), y oculto no le quita nada a la lectura.
 */
export const SIGNAL = {
  row: 'data-signal-row',
  today: 'data-signal-today',
  line: 'data-signal-line',
  head: 'data-signal-head',
  pulse: 'data-signal-pulse',
  tile: 'data-signal-tile',
  glow: 'data-signal-glow',
  kora: 'data-signal-kora',
} as const;

type SignalPart = keyof typeof SIGNAL;

/** Helper para escribir el atributo en JSX sin repetir el objeto vacío. */
export const signalPart = (part: SignalPart) => ({ [SIGNAL[part]]: '' });

const partOf = (row: Element, part: SignalPart) => row.querySelector(`[${SIGNAL[part]}]`);

/**
 * La animación de la tabla, en dos capas:
 *
 * 1. **Entrada** (play-once): fila por fila, el "hoy" llega desde la
 *    izquierda, la flecha se dibuja hacia la derecha y, cuando termina, el tile
 *    de "Con Kora" aparece y se enciende. Se lee de izquierda a derecha, que es
 *    el sentido de la frase.
 * 2. **Señal** (bucle): un pulso ámbar recorre cada flecha y, al llegar,
 *    vuelve a encender el tile. Las filas se disparan en cascada hacia abajo.
 *    Arranca recién cuando terminó la entrada, y solo corre con la sección en
 *    pantalla: fuera de ella se pausa.
 *
 * Las dos capas no comparten propiedad sobre el mismo nodo: la entrada anima
 * la escala del tile y la señal anima su halo, que es un elemento aparte. Así
 * ninguna le pisa el tween a la otra.
 *
 * Todo lo que se mueve es `transform` u `opacity`: no hay layout ni pintura
 * por cuadro, y siete pulsos en bucle no le cuestan nada al scroll.
 */
export function useSignalFlow<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const scope = ref.current;
      if (!scope) return;

      const mm = gsap.matchMedia();

      mm.add(MOTION_CONDITIONS, (context) => {
        const { isDesktop, prefersReduced } = context.conditions as MotionConditions;

        const rows = Array.from(scope.querySelectorAll<HTMLElement>(`[${SIGNAL.row}]`));
        if (rows.length === 0) return;

        const { durations, easings, staggers, reducedMotion, signalFlow } = tokens.motion;
        const trigger = { trigger: scope, start: 'top 80%', ...PLAY_ONCE };

        // Movimiento reducido: un fundido por fila y nada más. Sin señal en bucle.
        if (motionIsReduced(prefersReduced)) {
          gsap.from(rows, {
            opacity: 0,
            duration: reducedMotion.duration,
            ease: 'none',
            stagger: reducedMotion.stagger,
            scrollTrigger: trigger,
          });
          return;
        }

        // En móvil, recorridos más cortos y escalonado más rápido (la regla de `useScrollReveal`).
        const duration = isDesktop ? durations.slow : durations.base;
        const stagger = isDesktop ? staggers.loose : staggers.tight;
        const shift = isDesktop ? signalFlow.enterShift : signalFlow.enterShift * 0.6;

        // — Capa 2: la señal. Se arma en pausa; la enciende `sync`. —
        const signal = gsap.timeline({
          paused: true,
          repeat: -1,
          repeatDelay: signalFlow.rest,
        });

        rows.forEach((row, index) => {
          const at = index * signalFlow.cascade;
          const arrival = at + signalFlow.travel;

          signal
            .fromTo(
              partOf(row, 'pulse'),
              { xPercent: -100, opacity: 1 },
              { xPercent: 0, duration: signalFlow.travel, ease: easings.inOut },
              at,
            )
            .to(partOf(row, 'pulse'), { opacity: 0, duration: signalFlow.igniteIn }, arrival)
            .to(
              partOf(row, 'glow'),
              { opacity: 1, duration: signalFlow.igniteIn, ease: easings.outQuart },
              arrival - signalFlow.igniteIn / 2,
            )
            .to(partOf(row, 'glow'), {
              opacity: 0,
              duration: signalFlow.igniteOut,
              ease: easings.inOut,
            });
        });

        /*
          La señal corre solo si se cumplen las dos cosas: la entrada ya terminó
          y la sección está en pantalla. Con el disparador de visibilidad por un
          lado y la entrada por otro, cualquiera de los dos puede llegar primero.
        */
        let entered = false;
        let visible = false;
        const sync = () => (entered && visible ? signal.play() : signal.pause());

        ScrollTrigger.create({
          trigger: scope,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => {
            visible = self.isActive;
            sync();
          },
        });

        // — Capa 1: la entrada. —
        const entry = gsap.timeline({
          scrollTrigger: trigger,
          onComplete: () => {
            entered = true;
            sync();
          },
        });

        rows.forEach((row, index) => {
          const at = index * stagger;
          const lineAt = at + duration * 0.25;
          const landAt = lineAt + duration * 0.7;

          entry
            .from(
              partOf(row, 'today'),
              { opacity: 0, x: -shift, duration, ease: easings.outExpoSoft },
              at,
            )
            .fromTo(
              partOf(row, 'line'),
              { scaleX: 0 },
              { scaleX: 1, duration, ease: easings.outQuart },
              lineAt,
            )
            .from(
              partOf(row, 'head'),
              { opacity: 0, x: -shift / 2, duration: durations.fast, ease: easings.outQuart },
              landAt - durations.fast / 2,
            )
            .fromTo(
              partOf(row, 'tile'),
              { scale: signalFlow.tileFrom, opacity: 0 },
              { scale: 1, opacity: 1, duration: durations.base, ease: easings.outBack },
              landAt,
            )
            .fromTo(
              partOf(row, 'glow'),
              { opacity: 0 },
              {
                opacity: 1,
                duration: signalFlow.igniteIn,
                ease: easings.outQuart,
                yoyo: true,
                repeat: 1,
                repeatDelay: signalFlow.igniteIn,
              },
              landAt,
            )
            .from(
              partOf(row, 'kora'),
              { opacity: 0, x: shift, duration, ease: easings.outExpoSoft },
              landAt,
            );
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return ref;
}
