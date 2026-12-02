'use client';

import { forwardRef, useId } from 'react';
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

import { cn } from '@/utils/cn';

/**
 * Campos del panel: caja clara con la etiqueta arriba y una ayuda o un error
 * abajo. Los del sitio (`UnderlineField`) son para el bloque oscuro de
 * contacto y no sirven sobre fondo claro.
 */

type ShellProps = {
  label: string;
  /** Texto de ayuda bajo el campo. Si hay error, se muestra el error. */
  help?: ReactNode;
  error?: string;
  /** Marca el campo como pendiente para poder publicar. */
  highlight?: boolean;
  /** Etiqueta solo para lectores de pantalla (el contexto ya la dice). */
  hideLabel?: boolean;
  className?: string;
};

const CONTROL =
  'w-full rounded-input border border-hairline bg-surface px-3 py-2 text-base text-heading ' +
  'placeholder:text-placeholder transition-colors duration-200 ease-out ' +
  'focus:border-ink focus:outline-none focus-visible:shadow-focus ' +
  'read-only:bg-canvas read-only:text-muted disabled:bg-canvas disabled:text-muted';

const HIGHLIGHT = 'border-accent-soft bg-accent-wash';
const ERROR = 'border-danger';

function useFieldIds(id: string | undefined) {
  const generated = useId();
  const fieldId = id ?? generated;
  return { fieldId, noteId: `${fieldId}-note` };
}

function Shell({
  fieldId,
  noteId,
  label,
  help,
  error,
  hideLabel,
  className,
  children,
}: ShellProps & { fieldId: string; noteId: string; children: ReactNode }) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <label
        htmlFor={fieldId}
        className={cn('text-sm font-medium text-heading', hideLabel && 'sr-only')}
      >
        {label}
      </label>
      {children}
      {error ? (
        <p id={noteId} className="text-sm text-danger">
          {error}
        </p>
      ) : help ? (
        <p id={noteId} className="text-sm text-muted">
          {help}
        </p>
      ) : null}
    </div>
  );
}

const controlClasses = ({ error, highlight }: Pick<ShellProps, 'error' | 'highlight'>) =>
  cn(CONTROL, highlight && HIGHLIGHT, error && ERROR);

type InputProps = ShellProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'className'>;

export const TextField = forwardRef<HTMLInputElement, InputProps>(function TextField(
  { label, help, error, highlight, hideLabel, className, id, ...rest },
  ref,
) {
  const { fieldId, noteId } = useFieldIds(id);
  return (
    <Shell {...{ fieldId, noteId, label, help, error, hideLabel, className }}>
      <input
        ref={ref}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || help ? noteId : undefined}
        className={controlClasses({ error, highlight })}
        {...rest}
      />
    </Shell>
  );
});

type TextAreaProps = ShellProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'>;

export const TextAreaField = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextAreaField(
  { label, help, error, highlight, hideLabel, className, id, rows = 3, ...rest },
  ref,
) {
  const { fieldId, noteId } = useFieldIds(id);
  return (
    <Shell {...{ fieldId, noteId, label, help, error, hideLabel, className }}>
      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || help ? noteId : undefined}
        className={cn(controlClasses({ error, highlight }), 'resize-y leading-relaxed')}
        {...rest}
      />
    </Shell>
  );
});

type SelectProps = ShellProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className'> & {
    options: readonly { value: string; label: string }[];
  };

export const SelectField = forwardRef<HTMLSelectElement, SelectProps>(function SelectField(
  { label, help, error, highlight, hideLabel, className, id, options, ...rest },
  ref,
) {
  const { fieldId, noteId } = useFieldIds(id);
  return (
    <Shell {...{ fieldId, noteId, label, help, error, hideLabel, className }}>
      <select
        ref={ref}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || help ? noteId : undefined}
        className={controlClasses({ error, highlight })}
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Shell>
  );
});
