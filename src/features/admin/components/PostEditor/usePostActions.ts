'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import type { Dispatch, FormEvent, SetStateAction } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { toast } from 'sonner';

import { ROUTES_ADMIN } from '@/constants/routes.admin';
import { ROUTES_API } from '@/constants/routes.api';
import type { Locale } from '@/i18n/config';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { errorCode, errorMessage, useAdminError } from '../../hooks/useAdminError';
import { adminApi } from '../../services/adminApi';
import type { AdminPostDetail, EditorValues } from '../../types';
import type { ConfirmAction } from './ConfirmDialog';

const copy = adminCopy.editor.actions;

export type EditorBusy = 'save' | 'preview' | 'publish' | ConfirmAction | null;

type Options = {
  detail: AdminPostDetail;
  setDetail: Dispatch<SetStateAction<AdminPostDetail>>;
  form: UseFormReturn<EditorValues>;
  locale: Locale;
  /** Publicar falló porque falta completar algo. */
  onIncomplete: () => void;
};

/**
 * Las acciones del editor contra el BFF. Publicar y la vista previa guardan
 * antes, así lo que se publica o se mira es siempre lo que está en pantalla.
 */
export function usePostActions({ detail, setDetail, form, locale, onIncomplete }: Options) {
  const router = useRouter();
  const onError = useAdminError({ keepPage: true });
  const [busy, setBusy] = useState<EditorBusy>(null);
  const [confirming, setConfirming] = useState<ConfirmAction | null>(null);

  const { handleSubmit, reset, setError, formState } = form;

  /**
   * La versión de la nota que tiene cargada el editor. En una ref y no en
   * `detail`: publicar guarda y enseguida publica, dentro de la misma
   * función, y ahí `detail` todavía es el de antes de guardar.
   */
  const version = useRef(detail.version);

  /**
   * Toma la nota como quedó en el servidor. `keepValues` conserva lo que hay
   * en pantalla (si se siguió escribiendo durante el pedido, sigue sin guardar).
   */
  const adopt = (post: AdminPostDetail, keepValues = false) => {
    version.current = post.version;
    setDetail(post);
    reset({ slug: post.slug, content: post.draft }, { keepValues });
  };

  const saveValues = async (values: EditorValues) => {
    try {
      const { post } = await adminApi.savePost(detail.id, values, version.current);
      adopt(post, true);
      return post;
    } catch (error) {
      const code = errorCode(error);
      if (code === 'SLUG_TAKEN' || code === 'SLUG_LOCKED') {
        setError('slug', { message: errorMessage(code) }, { shouldFocus: true });
      }
      onError(error);
      return null;
    }
  };

  /** Valida y guarda. `null` si no se pudo. */
  const persist = () =>
    new Promise<AdminPostDetail | null>((resolve) => {
      void handleSubmit(
        async (values) => resolve(await saveValues(values)),
        () => {
          toast.error(errorMessage('VALIDATION_ERROR'));
          resolve(null);
        },
      )();
    });

  const run = async (kind: Exclude<EditorBusy, null>, task: () => Promise<void>) => {
    setBusy(kind);
    try {
      await task();
    } finally {
      setBusy(null);
    }
  };

  const save = (event?: FormEvent) => {
    event?.preventDefault();
    return run('save', async () => {
      if (await persist()) toast.success(copy.saved);
    });
  };

  const preview = () => {
    // Se abre ya, dentro del clic: abierta después del `await`, el navegador
    // la trataría como un pop-up y la bloquearía.
    const tab = window.open('', '_blank');

    return run('preview', async () => {
      const ready = formState.isDirty ? await persist() : detail;
      if (!ready || !tab) {
        tab?.close();
        return;
      }
      tab.location.href = ROUTES_API.admin.preview(detail.id, locale);
    });
  };

  const publish = () =>
    run('publish', async () => {
      if (formState.isDirty && !(await persist())) return;

      try {
        const { post } = await adminApi.publish(detail.id, version.current);
        adopt(post);
        toast.success(copy.published);
      } catch (error) {
        if (errorCode(error) === 'INCOMPLETE') {
          onIncomplete();
          toast.error(copy.incomplete);
          return;
        }
        onError(error);
      }
    });

  const confirm = () => {
    const action = confirming;
    if (!action) return;

    return run(action, async () => {
      try {
        if (action === 'delete') {
          await adminApi.deletePost(detail.id);
          toast.success(copy.deleted);
          router.replace(ROUTES_ADMIN.home);
          router.refresh();
          return;
        }

        if (action === 'unpublish') {
          // El borrador no cambia: lo que hay en pantalla queda como está.
          adopt((await adminApi.unpublish(detail.id, version.current)).post, true);
          toast.success(copy.unpublished);
        } else {
          adopt((await adminApi.discard(detail.id, version.current)).post);
          toast.success(copy.discarded);
        }
      } catch (error) {
        onError(error);
      } finally {
        setConfirming(null);
      }
    });
  };

  return {
    busy,
    confirming,
    save,
    preview,
    publish,
    askConfirmation: setConfirming,
    cancelConfirmation: () => setConfirming(null),
    confirm,
  };
}
