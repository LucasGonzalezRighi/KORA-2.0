'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/atoms/Button';
import { adminCopy } from '@/i18n/dictionaries/admin';
import { COVER_MAX_BYTES } from '@/server/blob/image';
import { cn } from '@/utils/cn';

import { useAdminError } from '../../hooks/useAdminError';
import { adminApi } from '../../services/adminApi';
import type { EditorValues } from '../../types';
import { useEditorUi } from './EditorUi';

const copy = adminCopy.editor.fields;

/**
 * La portada: sube la imagen a Blob en el acto y deja su URL en el
 * formulario. Queda asignada a la nota recién al guardar; la anterior se
 * borra cuando ninguna versión de la nota la usa.
 */
export function CoverUpload() {
  const { control, setValue } = useFormContext<EditorValues>();
  const cover = useWatch({ control, name: 'content.cover' });
  const { missing } = useEditorUi();
  const onError = useAdminError({ keepPage: true });
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const onFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Permite volver a elegir el mismo archivo.
    event.target.value = '';
    if (!file) return;

    if (file.size > COVER_MAX_BYTES) {
      toast.error(adminCopy.errors.FILE_TOO_LARGE);
      return;
    }

    setUploading(true);
    try {
      const { url } = await adminApi.uploadCover(file);
      setValue('content.cover', url, { shouldDirty: true });
    } catch (error) {
      onError(error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-heading">{copy.cover}</span>
      <div
        className={cn(
          'flex flex-col gap-4 rounded-card border p-3 sm:flex-row sm:items-center',
          missing?.has('cover') ? 'border-accent-soft bg-accent-wash' : 'border-hairline',
        )}
      >
        {cover ? (
          <Image
            src={cover}
            alt=""
            width={240}
            height={135}
            className="aspect-video w-full rounded-media object-cover sm:w-60"
          />
        ) : (
          <div className="grid aspect-video w-full place-items-center rounded-media bg-canvas text-sm text-muted sm:w-60">
            {copy.coverEmpty}
          </div>
        )}

        <div className="flex flex-col items-start gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            tabIndex={-1}
            aria-hidden
            onChange={onFile}
          />
          <Button size="sm" onClick={() => inputRef.current?.click()} disabled={uploading}>
            {uploading ? copy.coverUploading : cover ? copy.coverReplace : copy.coverUpload}
          </Button>
          <p className="text-sm text-muted">{copy.coverHelp}</p>
        </div>
      </div>
    </div>
  );
}
