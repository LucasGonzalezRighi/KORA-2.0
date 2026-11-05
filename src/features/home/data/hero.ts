import { Boxes, Zap, createLucideIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Los tres ítems de abajo del hero. Igual que el resto de la data de la home,
 * acá vive solo lo que no se traduce: el orden y el ícono.
 */
export const HERO_FEATURE_IDS = ['procesos', 'datos', 'operaciones'] as const;

export type HeroFeatureId = (typeof HERO_FEATURE_IDS)[number];

/**
 * Tres barras que crecen, sin ejes: el ícono de "Datos para tomar decisiones".
 * Los de lucide traen ejes o son líneas sueltas; el diseño son rectángulos.
 */
const BarsTrio = createLucideIcon('BarsTrio', [
  ['rect', { x: '3', y: '13', width: '4.5', height: '8', rx: '1', key: 'barra-1' }],
  ['rect', { x: '9.75', y: '8', width: '4.5', height: '13', rx: '1', key: 'barra-2' }],
  ['rect', { x: '16.5', y: '3', width: '4.5', height: '18', rx: '1', key: 'barra-3' }],
]);

export const HERO_FEATURE_ICONS: Record<HeroFeatureId, LucideIcon> = {
  procesos: Boxes,
  datos: BarsTrio,
  operaciones: Zap,
};
