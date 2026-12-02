import { describe, expect, it } from 'vitest';

import { emptyContent } from './content';
import { completeEditorial, completeRadar } from './fixtures';
import { draftContentSchema, publishContentSchema } from './schema';

describe('draftContentSchema', () => {
  it('acepta un borrador vacío', () => {
    expect(draftContentSchema.safeParse(emptyContent('radar')).success).toBe(true);
    expect(draftContentSchema.safeParse(emptyContent('editorial')).success).toBe(true);
  });

  it('rechaza una categoría que no existe', () => {
    const content = { ...emptyContent('editorial'), category: 'cualquiera' };
    expect(draftContentSchema.safeParse(content).success).toBe(false);
  });
});

describe('publishContentSchema', () => {
  it('acepta una nota completa', () => {
    expect(publishContentSchema.safeParse(completeEditorial()).success).toBe(true);
    expect(publishContentSchema.safeParse(completeRadar()).success).toBe(true);
  });

  it('marca el texto que falta en portugués', () => {
    const content = completeEditorial();
    content.title = { ...content.title, pt: '' };

    const result = publishContentSchema.safeParse(content);

    expect(result.success).toBe(false);
    expect(result.error?.issues.map((issue) => issue.path)).toContainEqual(['title', 'pt']);
  });

  it('no acepta un texto hecho solo de espacios', () => {
    const content = completeEditorial();
    content.lead = { ...content.lead, en: '   ' };

    expect(publishContentSchema.safeParse(content).success).toBe(false);
  });

  it('exige al menos un bloque en el cuerpo', () => {
    expect(publishContentSchema.safeParse({ ...completeEditorial(), body: [] }).success).toBe(
      false,
    );
  });

  it('exige portada', () => {
    expect(publishContentSchema.safeParse({ ...completeEditorial(), cover: '' }).success).toBe(
      false,
    );
  });
});
