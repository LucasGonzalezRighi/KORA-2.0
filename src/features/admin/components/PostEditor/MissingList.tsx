'use client';

import { LOCALE_CODES, type Locale } from '@/i18n/config';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { fieldLabel } from '../../model/fieldLabel';
import { format } from '../../model/format';

const copy = adminCopy.editor.missing;

/** Cuántos faltantes se listan por idioma antes de resumir el resto. */
const VISIBLE_PER_LOCALE = 6;

/**
 * Lo que falta para publicar, por idioma. Aparece después de intentar
 * publicar y se va achicando a medida que se completa.
 */
export function MissingList({
  missing,
  onSelectLocale,
}: {
  missing: Record<Locale, string[]>;
  onSelectLocale: (locale: Locale) => void;
}) {
  const locales = LOCALE_CODES.filter((locale) => missing[locale].length > 0);
  if (locales.length === 0) return null;

  return (
    <div
      role="status"
      className="flex flex-col gap-3 rounded-card border border-accent-soft bg-accent-wash p-4"
    >
      <p className="font-medium text-heading">{copy.title}</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {locales.map((locale) => {
          const paths = missing[locale];
          const hidden = paths.length - VISIBLE_PER_LOCALE;
          return (
            <div key={locale} className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => onSelectLocale(locale)}
                className="w-fit text-sm font-medium text-heading underline underline-offset-4"
              >
                {adminCopy.locales[locale]}
              </button>
              <ul className="list-disc pl-5 text-sm text-body">
                {paths.slice(0, VISIBLE_PER_LOCALE).map((path) => (
                  <li key={path}>{fieldLabel(path)}</li>
                ))}
                {hidden > 0 ? (
                  <li className="list-none text-muted">{format(copy.more, { n: hidden })}</li>
                ) : null}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
