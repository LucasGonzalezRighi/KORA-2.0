import type {
  EditorialContent,
  LocalizedText,
  PostContent,
  PostTemplate,
  RadarContent,
} from './schema';

export type { EditorialContent, LocalizedText, PostContent, PostTemplate, RadarContent };

/** Las plantillas, en el orden en que las ofrece el panel. */
export const POST_TEMPLATES = ['editorial', 'radar'] as const satisfies readonly PostTemplate[];

export function emptyText(): LocalizedText {
  return { es: '', en: '', pt: '' };
}

export function emptyStep(): EditorialContent['steps'][number] {
  return { title: emptyText(), description: emptyText() };
}

export function emptyRadarItem(): RadarContent['items'][number] {
  return {
    area: emptyText(),
    category: 'radar-ia',
    title: emptyText(),
    description: emptyText(),
    relevance: 'watch',
    advice: emptyText(),
  };
}

/**
 * Nota nueva: todos los textos vacíos y un elemento en cada lista, para que el
 * formulario arranque con algo que completar en lugar de una lista vacía.
 */
export function emptyContent(template: PostTemplate): PostContent {
  const base = {
    cover: '',
    readMinutes: 1,
    publishedAt: null,
    kicker: emptyText(),
    title: emptyText(),
    excerpt: emptyText(),
    lead: emptyText(),
    subscribeTitle: emptyText(),
    steps: [emptyStep()],
  };

  if (template === 'radar') {
    return {
      template,
      category: 'radar-ia',
      ...base,
      summary: emptyText(),
      items: [emptyRadarItem()],
    };
  }

  return {
    template,
    category: 'estandarizacion',
    ...base,
    summary: [emptyText()],
    body: [{ kind: 'paragraph', text: emptyText() }],
  };
}
