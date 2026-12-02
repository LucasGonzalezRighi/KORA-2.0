'use client';

import { LOCALE_CODES, type Locale } from '@/i18n/config';
import { adminCopy } from '@/i18n/dictionaries/admin';
import { cn } from '@/utils/cn';

const copy = adminCopy.editor;

/**
 * ES / EN / PT: en qué idioma se escribe. Cada pestaña lleva un punto lleno
 * si ese idioma está completo para publicar, y vacío si falta algo.
 */
export function LocaleTabs({
  active,
  onChange,
  missingCount,
}: {
  active: Locale;
  onChange: (locale: Locale) => void;
  missingCount: Record<Locale, number>;
}) {
  return (
    <div
      role="group"
      className="flex w-fit gap-1 rounded-pill border border-hairline bg-surface p-1"
    >
      {LOCALE_CODES.map((locale) => {
        const complete = missingCount[locale] === 0;
        const selected = locale === active;
        return (
          <button
            key={locale}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(locale)}
            className={cn(
              'inline-flex items-center gap-2 rounded-pill px-4 py-1.5 text-sm font-medium transition-colors',
              'focus-visible:shadow-focus focus-visible:outline-none',
              selected ? 'bg-heading text-on-inverse' : 'text-body hover:bg-canvas',
            )}
          >
            {adminCopy.locales[locale]}
            <span
              aria-hidden
              className={cn(
                'size-2 rounded-full',
                complete ? 'bg-accent-mark' : 'border border-current',
              )}
            />
            <span className="sr-only">{complete ? copy.tabComplete : copy.tabIncomplete}</span>
          </button>
        );
      })}
    </div>
  );
}
