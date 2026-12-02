'use client';

import { Button } from '@/components/atoms/Button';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { Dialog } from '../Dialog/Dialog';

export type ConfirmAction = keyof Omit<typeof adminCopy.editor.confirm, 'cancel'>;

/** Confirmación de lo que no se deshace con un clic: despublicar, descartar, borrar. */
export function ConfirmDialog({
  action,
  busy,
  onConfirm,
  onCancel,
}: {
  action: ConfirmAction | null;
  busy: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const copy = action ? adminCopy.editor.confirm[action] : null;

  return (
    <Dialog open={action !== null} title={copy?.title ?? ''} onClose={() => !busy && onCancel()}>
      <p className="text-sm leading-relaxed text-body">{copy?.body}</p>
      <div className="flex flex-wrap justify-end gap-3">
        <Button size="sm" onClick={onCancel} disabled={busy}>
          {adminCopy.editor.confirm.cancel}
        </Button>
        <Button size="sm" variant="solid" onClick={onConfirm} disabled={busy}>
          {copy?.confirm}
        </Button>
      </div>
    </Dialog>
  );
}
