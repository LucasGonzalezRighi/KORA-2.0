'use client';

import { useFieldArray, useFormContext } from 'react-hook-form';

import { CATEGORY_IDS } from '@/features/blog/data/categories';
import { emptyRadarItem, type RadarContent } from '@/features/blog/model';
import { RELEVANCE_LEVELS } from '@/features/blog/types';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { format } from '../../model/format';
import type { EditorVocabulary } from '../../types';
import { SelectField } from '../Field';
import { EditorList, EditorListItem, EditorSection } from './EditorSection';
import { useEditorUi } from './EditorUi';
import { LocalizedField } from './LocalizedField';

const copy = adminCopy.editor;

type RadarValues = { slug: string; content: RadarContent };

/**
 * Lo propio del Radar IA: el resumen en un párrafo y las novedades. La
 * categoría y la relevancia de cada novedad se eligen una sola vez, para los
 * 3 idiomas.
 */
export function RadarFields({ vocabulary }: { vocabulary: EditorVocabulary }) {
  const { control, register } = useFormContext<RadarValues>();
  const { missing } = useEditorUi();
  const items = useFieldArray({ control, name: 'content.items' });

  const categoryOptions = CATEGORY_IDS.map((id) => ({
    value: id,
    label: vocabulary.categories[id],
  }));
  const relevanceOptions = RELEVANCE_LEVELS.map((level) => ({
    value: level,
    label: vocabulary.relevance[level],
  }));

  return (
    <>
      <EditorSection title={copy.sections.summaryRadar}>
        <LocalizedField
          name="content.summary"
          label={copy.sections.summaryRadar}
          multiline
          rows={4}
        />
      </EditorSection>

      <EditorSection title={copy.sections.items} highlight={missing?.has('items')}>
        <EditorList
          count={items.fields.length}
          addLabel={copy.list.addItem}
          onAdd={() => items.append(emptyRadarItem())}
        >
          {items.fields.map((field, index) => (
            <EditorListItem
              key={field.id}
              title={format(copy.fields.item, { n: index + 1 })}
              index={index}
              count={items.fields.length}
              onMove={items.move}
              onRemove={items.remove}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <SelectField
                  label={copy.fields.itemCategory}
                  options={categoryOptions}
                  {...register(`content.items.${index}.category`)}
                />
                <SelectField
                  label={copy.fields.itemRelevance}
                  options={relevanceOptions}
                  {...register(`content.items.${index}.relevance`)}
                />
              </div>
              <LocalizedField name={`content.items.${index}.area`} label={copy.fields.itemArea} />
              <LocalizedField name={`content.items.${index}.title`} label={copy.fields.itemTitle} />
              <LocalizedField
                name={`content.items.${index}.description`}
                label={copy.fields.itemDescription}
                multiline
              />
              <LocalizedField
                name={`content.items.${index}.advice`}
                label={copy.fields.itemAdvice}
                multiline
                rows={2}
              />
            </EditorListItem>
          ))}
        </EditorList>
      </EditorSection>
    </>
  );
}
