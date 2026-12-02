'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

import { ROUTES_ADMIN } from '@/constants/routes.admin';
import {
  draftContentSchema,
  estimateReadMinutes,
  isValidSlug,
  missingFields,
  slugify,
  type PostContent,
} from '@/features/blog/model';
import { DEFAULT_LOCALE, LOCALE_CODES, type Locale } from '@/i18n/config';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { useUnsavedChangesGuard } from '../../hooks/useUnsavedChangesGuard';
import { locksFields } from '../../model/editorState';
import type { AdminPostDetail, EditorValues, EditorVocabulary } from '../../types';
import { ConfirmDialog } from './ConfirmDialog';
import { EditorActions } from './EditorActions';
import { EditorialFields } from './EditorialFields';
import { EditorSection } from './EditorSection';
import { EditorUiContext } from './EditorUi';
import { LocaleTabs } from './LocaleTabs';
import { LocalizedField } from './LocalizedField';
import { MetaFields } from './MetaFields';
import { MissingList } from './MissingList';
import { RadarFields } from './RadarFields';
import { StepsFields } from './StepsFields';
import { usePostActions } from './usePostActions';

const copy = adminCopy.editor;

const editorSchema = z.object({
  slug: z.string().refine(isValidSlug, copy.fields.slugInvalid),
  content: draftContentSchema,
});

/** Un slug que todavía sigue al título (o el provisorio de una nota nueva). */
const followsTitle = ({ slug, draft }: AdminPostDetail) =>
  slug.startsWith('borrador-') || slug === slugify(draft.title.es);

type PostEditorProps = { initial: AdminPostDetail; vocabulary: EditorVocabulary };

/**
 * El editor de una nota: un solo formulario con el contenido en los 3
 * idiomas. Las pestañas eligen qué idioma se ve; la estructura es común.
 */
export function PostEditor({ initial, vocabulary }: PostEditorProps) {
  const [detail, setDetail] = useState(initial);
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [showMissing, setShowMissing] = useState(false);

  const slugLocked = detail.publishedAt !== null;
  const [autoSlug, setAutoSlug] = useState(() => !slugLocked && followsTitle(initial));
  const [autoMinutes, setAutoMinutes] = useState(
    () => initial.draft.readMinutes === estimateReadMinutes(initial.draft),
  );

  const form = useForm<EditorValues>({
    resolver: zodResolver(editorSchema),
    defaultValues: { slug: initial.slug, content: initial.draft },
  });
  const { control, getValues, setValue, formState } = form;

  const content = useWatch({ control, name: 'content' }) as PostContent;
  const missing = useMemo(() => missingFields(content), [content]);
  const estimate = useMemo(() => estimateReadMinutes(content), [content]);
  const titleEs = content.title.es;

  // El slug sigue al título en español hasta que alguien lo edite a mano.
  useEffect(() => {
    if (!autoSlug || slugLocked) return;
    const next = slugify(titleEs);
    if (next && next !== getValues('slug')) {
      setValue('slug', next, { shouldDirty: true, shouldValidate: true });
    }
  }, [autoSlug, slugLocked, titleEs, getValues, setValue]);

  // Los minutos siguen al texto hasta que alguien los edite a mano.
  useEffect(() => {
    if (autoMinutes && getValues('content.readMinutes') !== estimate) {
      setValue('content.readMinutes', estimate, { shouldDirty: true });
    }
  }, [autoMinutes, estimate, getValues, setValue]);

  const actions = usePostActions({
    detail,
    setDetail,
    form,
    locale,
    onIncomplete: () => setShowMissing(true),
  });

  useUnsavedChangesGuard(formState.isDirty, copy.unsaved);

  const ui = useMemo(
    () => ({ locale, missing: showMissing ? new Set(missing[locale]) : null }),
    [locale, missing, showMissing],
  );

  const missingCount = useMemo(
    () =>
      Object.fromEntries(LOCALE_CODES.map((code) => [code, missing[code].length])) as Record<
        Locale,
        number
      >,
    [missing],
  );

  const template = detail.draft.template;

  return (
    <FormProvider {...form}>
      <EditorUiContext.Provider value={ui}>
        <form onSubmit={actions.save} noValidate className="flex flex-col gap-6 pb-40">
          <div className="flex flex-col gap-2">
            <Link
              href={ROUTES_ADMIN.home}
              className="inline-flex w-fit items-center gap-1.5 text-sm text-body underline-offset-4 hover:underline"
            >
              <ArrowLeft aria-hidden className="size-4" />
              {copy.back}
            </Link>
            <h1 className="text-2xl font-medium">{titleEs.trim() || adminCopy.list.untitled}</h1>
          </div>

          {showMissing ? <MissingList missing={missing} onSelectLocale={setLocale} /> : null}

          {/* Mientras se publica, descarta o borra no se escribe: la respuesta
              reemplaza lo que hay en pantalla. */}
          <fieldset
            disabled={locksFields(actions.busy)}
            className="m-0 flex min-w-0 flex-col gap-6 border-0 p-0 disabled:opacity-70"
          >
            <MetaFields
              template={template}
              vocabulary={vocabulary}
              slugLocked={slugLocked}
              autoMinutes={autoMinutes}
              onSlugEdited={() => setAutoSlug(false)}
              onMinutesEdited={() => setAutoMinutes(false)}
              onRecalculateMinutes={() => setAutoMinutes(true)}
            />

            {/* Las pestañas quedan a mano mientras se baja por los textos. */}
            <div className="sticky top-0 z-30 -mx-4 flex flex-col gap-2 bg-canvas/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
              <LocaleTabs active={locale} onChange={setLocale} missingCount={missingCount} />
              <p className="text-xs text-muted">{copy.localesHelp}</p>
            </div>

            <EditorSection title={copy.sections.texts}>
              <LocalizedField name="content.kicker" label={copy.fields.kicker} />
              <LocalizedField name="content.title" label={copy.fields.title} />
              <LocalizedField
                name="content.excerpt"
                label={copy.fields.excerpt}
                multiline
                rows={2}
              />
              <LocalizedField name="content.lead" label={copy.fields.lead} multiline rows={3} />
            </EditorSection>

            {template === 'editorial' ? (
              <EditorialFields />
            ) : (
              <RadarFields vocabulary={vocabulary} />
            )}

            <StepsFields />

            <EditorSection title={copy.fields.subscribeTitle}>
              <LocalizedField name="content.subscribeTitle" label={copy.fields.subscribeTitle} />
            </EditorSection>
          </fieldset>

          <EditorActions
            status={detail.statusView}
            isDirty={formState.isDirty}
            busy={actions.busy}
            locale={locale}
            onPreview={actions.preview}
            onPublish={actions.publish}
            onConfirm={actions.askConfirmation}
          />
        </form>

        <ConfirmDialog
          action={actions.confirming}
          busy={actions.busy !== null}
          onConfirm={actions.confirm}
          onCancel={actions.cancelConfirmation}
        />
      </EditorUiContext.Provider>
    </FormProvider>
  );
}
