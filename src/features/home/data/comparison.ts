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

import { WHATSAPP_GLYPH } from '@/components/atoms/WhatsAppButton';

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
 * Globo de chat con el auricular adentro, en línea: el mismo logo que el botón
 * flotante de WhatsApp (`WHATSAPP_GLYPH`), en el trazo de los demás íconos.
 */
const WhatsApp = createLucideIcon('WhatsApp', [
  ['path', { d: WHATSAPP_GLYPH.bubble, key: 'globo' }],
  ['path', { d: WHATSAPP_GLYPH.handset, key: 'auricular' }],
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
