'use client';

import { tokens } from '@/design-system';
import { useLivingGradient } from '@/hooks/animations';
import { cn } from '@/utils/cn';

/**
 * Fondo animado del hero: el degradé en movimiento (WebGL) más el grano de
 * película encima, como la referencia "Living gradients" pero con la paleta de
 * Kora (`heroGradient`).
 *
 * El canvas arranca invisible y aparece con un fundido cuando ya dibujó el
 * primer cuadro (`data-ready`). Mientras tanto, y si el navegador no puede
 * dibujarlo, se ve lo que tenga detrás: el hero lleva un respaldo en CSS con
 * los mismos colores (`bg-hero-fallback`).
 *
 * Decorativo: va con `aria-hidden` y sin eventos de puntero.
 */
export function LivingGradient({ className }: { className?: string }) {
  const canvasRef = useLivingGradient<HTMLCanvasElement>(tokens.color.heroGradient);

  return (
    <div aria-hidden className={cn('pointer-events-none', className)}>
      {/*
        `[&[data-ready]]` va escrito tal cual (es `LIVING_GRADIENT_READY`):
        Tailwind arma las clases leyendo el código, no ve las que se componen
        con variables.
      */}
      <canvas
        ref={canvasRef}
        className="block size-full opacity-0 transition-opacity duration-700 ease-out [&[data-ready]]:opacity-100"
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: tokens.textures.grain,
          backgroundSize: tokens.textures.grainSize,
          opacity: tokens.textures.grainOpacityHero,
        }}
      />
    </div>
  );
}
