import { adminCopy } from '@/i18n/dictionaries/admin';

import { format } from './format';

const copy = adminCopy.editor.missing;

type ListName = keyof typeof copy.lists;

const isListName = (value: string): value is ListName => value in copy.lists;
const isField = (value: string): value is keyof typeof copy.fields => value in copy.fields;
const isItemField = (value: string): value is keyof typeof copy.itemFields =>
  value in copy.itemFields;

/**
 * El nombre legible de una ruta de `missingFields` (`'body.2.text'` →
 * "Cuerpo · bloque 3"), para la lista de lo que falta para publicar.
 */
export function fieldLabel(path: string): string {
  const [head = '', index, child] = path.split('.');

  if (index === undefined) {
    // El resumen del radar es un texto; vacío en una editorial, es la lista.
    if (isField(head)) return copy.fields[head];
    if (isListName(head)) return copy.lists[head].empty;
    return path;
  }

  if (!isListName(head) || !/^\d+$/.test(index)) return path;

  const item = format(copy.lists[head].item, { n: Number(index) + 1 });
  // El texto de un bloque del cuerpo es el bloque mismo.
  if (child === undefined || child === 'text') return item;
  return isItemField(child) ? `${item} · ${copy.itemFields[child]}` : path;
}
