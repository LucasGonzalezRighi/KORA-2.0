'use client';

import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';

type DialogProps = {
  open: boolean;
  title: string;
  /** Escape o clic en el fondo. */
  onClose: () => void;
  children: ReactNode;
};

/**
 * Diálogo modal sobre `<dialog>` nativo: el navegador ya resuelve el foco
 * atrapado, Escape y el fondo inerte.
 */
export function Dialog({ open, title, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // El clic en el fondo llega con el `<dialog>` como destino.
        if (event.target === event.currentTarget) onClose();
      }}
      className="w-full max-w-md rounded-card bg-surface p-0 text-body shadow-panel backdrop:bg-heading/40"
    >
      <div className="flex flex-col gap-4 p-6">
        <h2 id={titleId} className="text-xl font-medium">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
