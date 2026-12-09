'use client';

import { useEffect, useState } from 'react';

import { AtmosphereShape } from './AtmosphereShape';
import { FOOTER_RESERVE, HERO_SHAPES, MARGIN_PATTERN } from './shapes';

/**
 * El fondo de toda la página: las formas difuminadas de Figma, como capas del
 * DOM detrás del contenido.
 *
 * Va **en el flujo del documento** (absoluta sobre el `body`, que es
 * `relative`), no fija: en el diseño cada forma está en un lugar concreto del
 * lienzo, y para que quede donde tiene que quedar el fondo tiene que medir lo
 * mismo que la página y scrollear con ella.
 *
 * **Quieto, sin parallax.** Cada forma tenía su parallax atado al scroll, y
 * eso era lo que trababa la página (lo marcó Kora): son entre 12 y 30 capas
 * de cientos de px, con 140–200px de blur y algunas con `mix-blend-mode`, que
 * el navegador tenía que volver a componer en cada cuadro del scroll. El
 * desplazamiento era tan sutil que sin él el fondo se ve igual.
 *
 * Las formas del hero se pintan una vez (y en la home, ninguna: ver abajo).
 * El patrón de márgenes se repite hasta el bloque de contacto, así el
 * ambiente cubre páginas de cualquier largo.
 */
export function Atmosphere() {
  const repeats = useMarginRepeats();

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-50 overflow-hidden">
      {/*
        Las formas del hero no van en la home: su hero de pantalla completa
        trae su propio fondo (`.hero-horizon`), y estas formas solo asomaban
        adentro del arco y debajo, tiñendo de naranja lo que tiene que ser el
        blanco del "planeta". En Nosotras y el blog sí van: son el color de su
        hero. Por CSS (`:has`) y no por ruta, así el átomo no sabe de páginas.
      */}
      <div className="contents [body:has(.hero-horizon)_&]:hidden">
        {HERO_SHAPES.map((shape) => (
          <AtmosphereShape key={shape.id} shape={shape} />
        ))}
      </div>

      {Array.from({ length: repeats }, (_, index) =>
        MARGIN_PATTERN.shapes.map((shape) => (
          <AtmosphereShape
            key={`${index}-${shape.id}`}
            shape={shape}
            offsetY={MARGIN_PATTERN.top + index * MARGIN_PATTERN.height}
          />
        )),
      )}
    </div>
  );
}

/**
 * Cuántas veces entra el patrón de márgenes entre su inicio y el contacto.
 *
 * Se mide el documento y no una constante porque el largo cambia por página
 * (home vs. Nosotras) y por idioma. Arranca en 1 para que servidor y cliente
 * rendericen lo mismo; el número real llega con la primera medición.
 */
function useMarginRepeats() {
  const [repeats, setRepeats] = useState(1);

  useEffect(() => {
    const measure = () => {
      const usable =
        document.documentElement.scrollHeight - MARGIN_PATTERN.top - FOOTER_RESERVE;
      setRepeats(Math.max(1, Math.ceil(usable / MARGIN_PATTERN.height)));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);

    return () => observer.disconnect();
  }, []);

  return repeats;
}
