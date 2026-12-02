import type { PostContent } from './schema';

const WORDS_PER_MINUTE = 200;

/** Textos en español que se leen de corrido (la volanta y el pie no cuentan). */
function readableSpanishTexts(content: PostContent): string[] {
  const common = [
    content.title.es,
    content.lead.es,
    ...content.steps.flatMap((step) => [step.title.es, step.description.es]),
  ];

  if (content.template === 'radar') {
    return [
      ...common,
      content.summary.es,
      ...content.items.flatMap((item) => [item.title.es, item.description.es, item.advice.es]),
    ];
  }

  return [
    ...common,
    ...content.summary.map((item) => item.es),
    ...content.body.map((block) => block.text.es),
  ];
}

/**
 * Minutos de lectura estimados a partir del texto en español. Es la
 * propuesta del panel; la persona puede pisarla.
 */
export function estimateReadMinutes(content: PostContent): number {
  const words = readableSpanishTexts(content)
    .join(' ')
    .split(/\s+/)
    .filter((word) => word.length > 0).length;

  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
