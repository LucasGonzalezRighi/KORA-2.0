import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { ReactNode } from 'react';

import { Button } from '@/components/atoms/Button';
import { adminCopy } from '@/i18n/dictionaries/admin';
import { cn } from '@/utils/cn';

const copy = adminCopy.editor.list;

/** Un bloque del editor con su título. `highlight`: le falta algo para publicar. */
export function EditorSection({
  title,
  highlight = false,
  children,
}: {
  title: string;
  highlight?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        'flex flex-col gap-5 rounded-card border bg-surface p-4 sm:p-6',
        highlight ? 'border-accent-soft' : 'border-hairline',
      )}
    >
      <h2 className="text-lg font-medium">{title}</h2>
      {children}
    </section>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="grid size-8 place-items-center rounded-pill text-body transition-colors focus-visible:shadow-focus focus-visible:outline-none enabled:hover:bg-canvas disabled:opacity-30"
    >
      {children}
    </button>
  );
}

type ListProps = {
  /** Cuántos elementos tiene la lista. */
  count: number;
  addLabel: string;
  onAdd: () => void;
  children: ReactNode;
};

/** Una lista ordenable del editor (viñetas, bloques, novedades, pasos). */
export function EditorList({ count, addLabel, onAdd, children }: ListProps) {
  return (
    <div className="flex flex-col gap-3">
      {count > 0 ? (
        <ol className="flex flex-col gap-3">{children}</ol>
      ) : (
        <p className="text-sm text-muted">{copy.empty}</p>
      )}
      <Button
        size="sm"
        className="self-start"
        onClick={onAdd}
        trailingIcon={<Plus aria-hidden className="size-4" />}
      >
        {addLabel}
      </Button>
    </div>
  );
}

type ItemProps = {
  title: string;
  index: number;
  count: number;
  onMove: (from: number, to: number) => void;
  onRemove: (index: number) => void;
  children: ReactNode;
};

/** Un elemento de una lista, con subir, bajar y quitar. */
export function EditorListItem({ title, index, count, onMove, onRemove, children }: ItemProps) {
  return (
    <li className="flex flex-col gap-3 rounded-card border border-hairline-soft bg-canvas p-3 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-heading">{title}</span>
        <div className="flex items-center gap-1">
          <IconButton
            label={copy.moveUp}
            disabled={index === 0}
            onClick={() => onMove(index, index - 1)}
          >
            <ArrowUp aria-hidden className="size-4" />
          </IconButton>
          <IconButton
            label={copy.moveDown}
            disabled={index === count - 1}
            onClick={() => onMove(index, index + 1)}
          >
            <ArrowDown aria-hidden className="size-4" />
          </IconButton>
          <IconButton label={copy.remove} onClick={() => onRemove(index)}>
            <Trash2 aria-hidden className="size-4" />
          </IconButton>
        </div>
      </div>
      {children}
    </li>
  );
}
