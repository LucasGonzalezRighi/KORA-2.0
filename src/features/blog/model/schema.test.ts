import { describe, expect, it } from 'vitest';

import { emptyContent, type EditorialContent } from './content';
import { draftContentSchema, publishContentSchema } from './schema';

/** Un editorial completo en los 3 idiomas, para variar de a un campo. */
function completeEditorial(): EditorialContent {
  const text = (value: string) => ({ es: value, en: value, pt: value });
  return {
    ...(emptyContent('editorial') as EditorialContent),
    cover: '/images/blog-cover.png',
    kicker: text('Serie'),
    title: text('Título'),
    excerpt: text('Bajada'),
    lead: text('Bajada larga'),
    subscribeTitle: text('Suscribite'),
    summary: [text('Una idea')],
    body: [{ kind: 'paragraph', text: text('Un párrafo') }],
    steps: [{ title: text('Paso'), description: text('Detalle') }],
  };
}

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
