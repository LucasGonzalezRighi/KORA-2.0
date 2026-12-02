'use client';

import { useFieldArray, useFormContext } from 'react-hook-form';

import { emptyText, type EditorialContent } from '@/features/blog/model';
import { ARTICLE_BLOCK_KINDS } from '@/features/blog/types';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { format } from '../../model/format';
import { SelectField } from '../Field';
import { EditorList, EditorListItem, EditorSection } from './EditorSection';
import { useEditorUi } from './EditorUi';
import { LocalizedField } from './LocalizedField';

const copy = adminCopy.editor;

const BLOCK_KIND_OPTIONS = ARTICLE_BLOCK_KINDS.map((kind) => ({
  value: kind,
  label: adminCopy.blockKinds[kind],
}));

type EditorialValues = { slug: string; content: EditorialContent };

/** Lo propio de la plantilla editorial: el resumen en viñetas y el cuerpo por bloques. */
export function EditorialFields() {
  const { control, register } = useFormContext<EditorialValues>();
  const { missing } = useEditorUi();
  const summary = useFieldArray({ control, name: 'content.summary' });
  const body = useFieldArray({ control, name: 'content.body' });

  return (
    <>
      <EditorSection title={copy.sections.summaryEditorial} highlight={missing?.has('summary')}>
        <EditorList
          count={summary.fields.length}
          addLabel={copy.list.addBullet}
          onAdd={() => summary.append(emptyText())}
        >
          {summary.fields.map((field, index) => {
            const title = format(copy.fields.bullet, { n: index + 1 });
            return (
              <EditorListItem
                key={field.id}
                title={title}
                index={index}
                count={summary.fields.length}
                onMove={summary.move}
                onRemove={summary.remove}
              >
                <LocalizedField
                  name={`content.summary.${index}`}
                  label={title}
                  multiline
                  rows={2}
                />
              </EditorListItem>
            );
          })}
        </EditorList>
      </EditorSection>

      <EditorSection title={copy.sections.body} highlight={missing?.has('body')}>
        <EditorList
          count={body.fields.length}
          addLabel={copy.list.addBlock}
          onAdd={() => body.append({ kind: 'paragraph', text: emptyText() })}
        >
          {body.fields.map((field, index) => {
            const title = format(copy.fields.block, { n: index + 1 });
            return (
              <EditorListItem
                key={field.id}
                title={title}
                index={index}
                count={body.fields.length}
                onMove={body.move}
                onRemove={body.remove}
              >
                <SelectField
                  label={copy.fields.blockKind}
                  options={BLOCK_KIND_OPTIONS}
                  className="sm:max-w-xs"
                  {...register(`content.body.${index}.kind`)}
                />
                <LocalizedField
                  name={`content.body.${index}.text`}
                  label={title}
                  multiline
                  rows={4}
                />
              </EditorListItem>
            );
          })}
        </EditorList>
      </EditorSection>
    </>
  );
}
