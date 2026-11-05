import { createLucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

/**
 * Aro con un punto relleno grande, tipo botón de opción.
 *
 * `CircleDot` de lucide no sirve: es un aro fino con un punto mínimo. Medido
 * en el diseño, el aro mide 1,2 veces la altura de las mayúsculas del texto,
 * con trazo de ~2px, y el punto ocupa casi la mitad del aro. Dibujado en la
 * grilla de 24 y renderizado a 20px, da esas proporciones con el texto `lg`.
 */
const RadioDot = createLucideIcon('RadioDot', [
  ['circle', { cx: '12', cy: '12', r: '9', strokeWidth: '2.25', key: 'aro' }],
  ['circle', { cx: '12', cy: '12', r: '4.5', fill: 'currentColor', stroke: 'none', key: 'punto' }],
]);

/** Bullet de las unidades de negocio: aro con punto + texto. */
export function BulletItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      {/* `mt-1` centra el aro en las mayúsculas del primer renglón, como en el diseño. */}
      <RadioDot aria-hidden className="mt-1 size-5 shrink-0 text-heading" />
      <span className="font-display text-lg leading-body tracking-tight text-heading">
        {children}
      </span>
    </li>
  );
}
