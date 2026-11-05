import {
  CodeXml,
  Database,
  FileSpreadsheet,
  FileText,
  Files,
  Layers,
  Monitor,
  Puzzle,
  Settings,
  Users,
  createLucideIcon,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Las filas de "Una forma más simple de trabajar": lo que hay hoy y en qué se
 * convierte con Kora.
 *
 * Igual que las cards de valor, acá vive solo lo que **no** se traduce: el
 * orden y los íconos. Los textos salen del diccionario, por estos mismos ids.
 */
export const COMPARISON_ROW_IDS = [
  'excel',
  'whatsapp',
  'manuales',
  'duplicada',
  'disperso',
  'descoordinados',
  'fragmentado',
] as const;

export type ComparisonRowId = (typeof COMPARISON_ROW_IDS)[number];

export type ComparisonIcons = {
  /** Ícono de línea, en tinta: cómo se trabaja hoy. */
  today: LucideIcon;
  /** Ícono en ámbar sobre el tile durazno: cómo queda con Kora. */
  kora: LucideIcon;
};

/*
  Tres de los íconos del diseño no existen en lucide, así que se dibujan acá
  con `createLucideIcon`: misma grilla de 24 y mismo trazo que el resto.
*/

/**
 * Globo de chat con el auricular adentro.
 *
 * lucide no trae logos de marca: es el globo de `MessageCircle` con un
 * auricular dibujado a mano, en el mismo trazo que los demás.
 */
const WhatsApp = createLucideIcon('WhatsApp', [
  ['path', { d: 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z', key: 'globo' }],
  [
    'path',
    {
      d: 'M9.5 8.6c.3-.3.8-.3 1 .1l.7 1.4c.2.3.1.7-.2.9l-.5.4a6 6 0 0 0 2.7 2.7l.4-.5c.2-.3.6-.4.9-.2l1.4.7c.4.2.4.7.1 1l-.6.6c-.6.6-1.6.7-2.4.3a9.5 9.5 0 0 1-4.1-4.1c-.4-.8-.3-1.8.3-2.4z',
      key: 'auricular',
    },
  ],
]);

/** Tres nodos unidos en triángulo: sistemas que se tocan pero no se coordinan. */
const NodesTriangle = createLucideIcon('NodesTriangle', [
  ['circle', { cx: '12', cy: '5', r: '2.5', key: 'nodo-arriba' }],
  ['circle', { cx: '5', cy: '18', r: '2.5', key: 'nodo-izq' }],
  ['circle', { cx: '19', cy: '18', r: '2.5', key: 'nodo-der' }],
  ['path', { d: 'M10.8 7.2 6.2 15.8', key: 'lado-izq' }],
  ['path', { d: 'm13.2 7.2 4.6 8.6', key: 'lado-der' }],
  ['path', { d: 'M7.5 18h9', key: 'base' }],
]);

/** Cuatro barras que crecen sobre una base: procesos que escalan. */
const BarsRising = createLucideIcon('BarsRising', [
  ['path', { d: 'M3 21h18', key: 'base' }],
  ['rect', { x: '4', y: '16', width: '3', height: '5', rx: '0.5', key: 'barra-1' }],
  ['rect', { x: '8.5', y: '12.5', width: '3', height: '8.5', rx: '0.5', key: 'barra-2' }],
  ['rect', { x: '13', y: '9', width: '3', height: '12', rx: '0.5', key: 'barra-3' }],
  ['rect', { x: '17.5', y: '5', width: '3', height: '16', rx: '0.5', key: 'barra-4' }],
]);

export const COMPARISON_ICONS: Record<ComparisonRowId, ComparisonIcons> = {
  excel: { today: FileSpreadsheet, kora: Monitor },
  whatsapp: { today: WhatsApp, kora: Settings },
  manuales: { today: FileText, kora: CodeXml },
  duplicada: { today: Files, kora: Settings },
  disperso: { today: Users, kora: Database },
  descoordinados: { today: NodesTriangle, kora: BarsRising },
  fragmentado: { today: Puzzle, kora: Layers },
};
