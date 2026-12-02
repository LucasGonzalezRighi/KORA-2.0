'use client';

import { useFormContext, useFormState } from 'react-hook-form';

import { CATEGORY_IDS } from '@/features/blog/data/categories';
import type { PostTemplate } from '@/features/blog/model';
import { adminCopy } from '@/i18n/dictionaries/admin';

import type { EditorValues, EditorVocabulary } from '../../types';
import { SelectField, TextField } from '../Field';
import { CoverUpload } from './CoverUpload';
import { EditorSection } from './EditorSection';

const copy = adminCopy.editor.fields;

type MetaFieldsProps = {
  template: PostTemplate;
  vocabulary: EditorVocabulary;
  /** La nota ya se publicó alguna vez: el slug no cambia más. */
  slugLocked: boolean;
  /** Los minutos siguen el cálculo automático. */
  autoMinutes: boolean;
  onSlugEdited: () => void;
  onMinutesEdited: () => void;
  onRecalculateMinutes: () => void;
};

/** "Datos de la nota": lo que no depende del idioma. */
export function MetaFields({
  template,
  vocabulary,
  slugLocked,
  autoMinutes,
  onSlugEdited,
  onMinutesEdited,
  onRecalculateMinutes,
}: MetaFieldsProps) {
  const { register, control } = useFormContext<EditorValues>();
  const { errors } = useFormState({ control });

  const categoryOptions = CATEGORY_IDS.map((id) => ({
    value: id,
    label: vocabulary.categories[id],
  }));

  return (
    <EditorSection title={adminCopy.editor.sections.meta}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label={copy.template}
          value={adminCopy.templates[template].label}
          readOnly
          tabIndex={-1}
        />
        <SelectField
          label={copy.category}
          options={categoryOptions}
          {...register('content.category')}
        />
      </div>

      <TextField
        label={copy.slug}
        readOnly={slugLocked}
        spellCheck={false}
        autoCapitalize="none"
        help={slugLocked ? copy.slugLocked : copy.slugHelp}
        error={errors.slug?.message}
        {...register('slug', { onChange: onSlugEdited })}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label={copy.date}
          type="date"
          help={copy.dateHelp}
          {...register('content.publishedAt', {
            setValueAs: (value: string | null) => (value ? value : null),
          })}
        />
        <TextField
          label={copy.readMinutes}
          type="number"
          inputMode="numeric"
          min={1}
          max={120}
          error={errors.content?.readMinutes ? copy.readMinutesInvalid : undefined}
          help={
            autoMinutes ? (
              copy.readMinutesAuto
            ) : (
              <>
                {copy.readMinutesManual}{' '}
                <button
                  type="button"
                  onClick={onRecalculateMinutes}
                  className="font-medium text-heading underline underline-offset-4"
                >
                  {copy.recalculate}
                </button>
              </>
            )
          }
          {...register('content.readMinutes', { valueAsNumber: true, onChange: onMinutesEdited })}
        />
      </div>

      <CoverUpload />
    </EditorSection>
  );
}
