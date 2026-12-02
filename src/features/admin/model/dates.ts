import { SITE } from '@/constants/site';

/** "18 sept 2026" a partir de una fecha `YYYY-MM-DD` (sin correrla de día por la zona). */
export function formatDay(isoDate: string): string {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

/** "18 sept, 14:05" en la hora de Kora. */
export function formatMoment(date: Date | string): string {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: SITE.timeZone,
  }).format(new Date(date));
}
