import { describe, expect, it } from 'vitest';

import { emptyContent, type EditorialContent } from './content';
import { estimateReadMinutes } from './readMinutes';

const words = (count: number) => Array.from({ length: count }, () => 'palabra').join(' ');

describe('estimateReadMinutes', () => {
  it('redondea hacia arriba a 200 palabras por minuto', () => {
    const content = emptyContent('editorial') as EditorialContent;
    content.lead = { es: words(150), en: '', pt: '' };
    content.body = [{ kind: 'paragraph', text: { es: words(300), en: '', pt: '' } }];

    expect(estimateReadMinutes(content)).toBe(3);
  });

  it('cuenta solo el español', () => {
    const content = emptyContent('editorial') as EditorialContent;
    content.lead = { es: '', en: words(1000), pt: words(1000) };

    expect(estimateReadMinutes(content)).toBe(1);
  });

  it('nunca da menos de un minuto', () => {
    expect(estimateReadMinutes(emptyContent('radar'))).toBe(1);
  });
});
