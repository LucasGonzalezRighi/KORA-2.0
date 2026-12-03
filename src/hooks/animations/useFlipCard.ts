'use client';

import { useRef } from 'react';

import { tokens } from '@/design-system';

import { POINTER_CONDITIONS, type MotionConditions, gsap, motionIsReduced, useGSAP } from './gsap';

/**
 * Atributos que marcan las piezas de una card que se da vuelta.
 *
 * El estado por defecto es el legible, sin JavaScript: el frente a la vista y
 * el dorso girado 180° con la cara de atrás oculta (`backface-visibility`), lo
 * pone el CSS de la card. El hook solo gira `inner` y anima el dorso.
 */
export const FLIP = {
  /** Lo que gira: lleva las dos caras apiladas. */
  inner: 'data-flip-inner',
  /** El brillo que cruza el dorso mientras gira. */
  sheen: 'data-flip-sheen',
  /** Lo que entra de a uno en el dorso, después del giro. */
  item: 'data-flip-item',
} as const;

/** Helper para escribir el atributo en JSX sin repetir el objeto vacío. */
export const flipPart = (part: keyof typeof FLIP) => ({ [FLIP[part]]: '' });

/**
 * Card que se da vuelta: con el cursor encima, o con el foco del teclado
 * adentro, gira y muestra el dorso.
 *
 * En touch no hay hover: se da vuelta con un toque y vuelve con otro. Los
 * toques sobre un link no la giran, para que el link funcione.
 *
 * Con movimiento reducido el cambio de cara es instantáneo, sin brillo ni
 * entrada escalonada.
 */
export function useFlipCard<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const root = ref.current;
      const inner = root?.querySelector<HTMLElement>(`[${FLIP.inner}]`);
      if (!root || !inner) return;

      const sheen = root.querySelector<HTMLElement>(`[${FLIP.sheen}]`);
      const items = Array.from(root.querySelectorAll<HTMLElement>(`[${FLIP.item}]`));
      const flip = tokens.motion.flipCard;
      const { easings, choreographyEase } = tokens.motion;

      const mm = gsap.matchMedia();

      mm.add(POINTER_CONDITIONS, (context) => {
        const { hasFinePointer, prefersReduced } = context.conditions as MotionConditions;
        const reduced = motionIsReduced(prefersReduced);
        let showsBack = false;

        gsap.set(inner, { transformPerspective: flip.perspective });

        const turn = (toBack: boolean) => {
          if (toBack === showsBack) return;
          showsBack = toBack;

          gsap.to(inner, {
            rotationY: toBack ? 180 : 0,
            y: toBack ? -flip.lift : 0,
            duration: reduced ? 0 : flip.duration,
            ease: flip.ease,
            overwrite: 'auto',
          });

          if (!toBack || reduced) return;

          if (sheen) {
            gsap.fromTo(
              sheen,
              { xPercent: -100, autoAlpha: 1 },
              { xPercent: 100, duration: flip.sheenDuration, ease: easings.inOut, overwrite: true },
            );
          }

          gsap.fromTo(
            items,
            { y: flip.itemsShift, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: flip.itemsDuration,
              delay: flip.itemsDelay,
              stagger: flip.itemsStagger,
              ease: choreographyEase.enter,
              overwrite: true,
            },
          );
        };

        const showBack = () => turn(true);
        const showFront = () => turn(false);
        const onFocusOut = (event: FocusEvent) => {
          if (!root.contains(event.relatedTarget as Node | null)) turn(false);
        };
        const onTap = (event: MouseEvent) => {
          if ((event.target as Element).closest('a')) return;
          turn(!showsBack);
        };

        root.addEventListener('focusin', showBack);
        root.addEventListener('focusout', onFocusOut);
        if (hasFinePointer) {
          root.addEventListener('pointerenter', showBack);
          root.addEventListener('pointerleave', showFront);
        } else {
          root.addEventListener('click', onTap);
        }

        return () => {
          root.removeEventListener('focusin', showBack);
          root.removeEventListener('focusout', onFocusOut);
          root.removeEventListener('pointerenter', showBack);
          root.removeEventListener('pointerleave', showFront);
          root.removeEventListener('click', onTap);

          // Las animaciones nacen en los eventos, fuera del contexto de
          // `matchMedia`: hay que matarlas y limpiar a mano al cambiar de
          // condición, o la card podría quedar dada vuelta.
          const parts = sheen ? [inner, sheen, ...items] : [inner, ...items];
          gsap.killTweensOf(parts);
          gsap.set(parts, { clearProps: 'transform,opacity,visibility' });
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return ref;
}
