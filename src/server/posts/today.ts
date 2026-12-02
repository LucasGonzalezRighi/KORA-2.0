import { SITE } from '@/constants/site';

/** La fecha (YYYY-MM-DD) de `now` en una zona horaria. */
export function dateInTimeZone(now: Date, timeZone: string): string {
  // `en-CA` formatea las fechas como YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/**
 * La fecha de hoy para Kora, que publica desde Buenos Aires: una nota
 * publicada a las 22 no puede salir con la fecha de mañana (en UTC ya es otro
 * día).
 */
export function siteToday(now = new Date()): string {
  return dateInTimeZone(now, SITE.timeZone);
}
