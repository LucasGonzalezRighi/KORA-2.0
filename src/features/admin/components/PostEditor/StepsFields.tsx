'use client';

import { useFieldArray, useFormContext } from 'react-hook-form';

import { emptyStep, type EditorialContent } from '@/features/blog/model';
import { adminCopy } from '@/i18n/dictionaries/admin';

import { format } from '../../model/format';
import { EditorList, EditorListItem, EditorSection } from './EditorSection';
import { useEditorUi } from './EditorUi';
import { LocalizedField } from './LocalizedField';

const copy = adminCopy.editor;

/** Los pasos tienen la misma forma en las dos plantillas. */
type StepsValues = { content: Pick<EditorialContent, 'steps'> };

/** "Qué hacer con esto": los pasos del final de la nota, en las dos plantillas. */
export function StepsFields() {
  const { control } = useFormContext<StepsValues>();
  const { missing } = useEditorUi();
  const steps = useFieldArray({ control, name: 'content.steps' });

  return (
    <EditorSection title={copy.sections.steps} highlight={missing?.has('steps')}>
      <EditorList
        count={steps.fields.length}
        addLabel={copy.list.addStep}
        onAdd={() => steps.append(emptyStep())}
      >
        {steps.fields.map((field, index) => (
          <EditorListItem
            key={field.id}
            title={format(copy.fields.step, { n: index + 1 })}
            index={index}
            count={steps.fields.length}
            onMove={steps.move}
            onRemove={steps.remove}
          >
            <LocalizedField name={`content.steps.${index}.title`} label={copy.fields.stepTitle} />
            <LocalizedField
              name={`content.steps.${index}.description`}
              label={copy.fields.stepDescription}
              multiline
              rows={2}
            />
          </EditorListItem>
        ))}
      </EditorList>
    </EditorSection>
  );
}
