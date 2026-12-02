'use client';

import { Button } from '@/components/atoms/Button';
import type { Locale } from '@/i18n/config';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { format } from '../../model/format';
import type { PostStatusView } from '../../types';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import type { ConfirmAction } from './ConfirmDialog';
import type { EditorBusy } from './usePostActions';

const copy = adminCopy.editor.actions;

const TEXT_BUTTON =
  'text-sm text-body underline-offset-4 transition-colors hover:text-heading hover:underline ' +
  'disabled:cursor-not-allowed disabled:opacity-55';

type EditorActionsProps = {
  status: PostStatusView;
  isDirty: boolean;
  busy: EditorBusy;
  locale: Locale;
  onPreview: () => void;
  onPublish: () => void;
  onConfirm: (action: ConfirmAction) => void;
};

/**
 * La barra fija de abajo. Qué acciones hay depende del estado (tabla del
 * diseño, §5.3): una nota publicada al día no tiene nada que publicar, salvo
 * que se la esté editando.
 */
export function EditorActions({
  status,
  isDirty,
  busy,
  locale,
  onPreview,
  onPublish,
  onConfirm,
}: EditorActionsProps) {
  const published = status !== 'draft';
  const hasChanges = status === 'published-with-changes' || (published && isDirty);
  const canPublish = !published || hasChanges;
  const disabled = busy !== null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-surface/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-narrow flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <StatusBadge status={status} />
          {isDirty ? <span className="text-xs text-accent">{copy.unsavedHint}</span> : null}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {hasChanges ? (
            <button
              type="button"
              className={TEXT_BUTTON}
              disabled={disabled}
              onClick={() => onConfirm('discard')}
            >
              {copy.discard}
            </button>
          ) : null}
          {published ? (
            <button
              type="button"
              className={TEXT_BUTTON}
              disabled={disabled}
              onClick={() => onConfirm('unpublish')}
            >
              {copy.unpublish}
            </button>
          ) : null}
          <button
            type="button"
            className={TEXT_BUTTON}
            disabled={disabled}
            onClick={() => onConfirm('delete')}
          >
            {copy.delete}
          </button>

          <Button type="submit" size="sm" disabled={disabled}>
            {busy === 'save' ? copy.saving : copy.save}
          </Button>
          <Button size="sm" disabled={disabled} onClick={onPreview}>
            {format(copy.previewIn, { locale: adminCopy.locales[locale] })}
          </Button>
          {canPublish ? (
            <Button size="sm" variant="solid" disabled={disabled} onClick={onPublish}>
              {busy === 'publish'
                ? copy.publishing
                : published
                  ? copy.publishChanges
                  : copy.publish}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
