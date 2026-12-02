import { describe, expect, it } from 'vitest';

import { missingFields } from './completeness';
import { emptyContent, type RadarContent } from './content';

describe('missingFields', () => {
  it('lista los textos vacíos de cada idioma con su ruta', () => {
    const missing = missingFields(emptyContent('radar'));

    expect(missing.en).toContain('title');
    expect(missing.en).toContain('items.0.title');
    expect(missing.pt).toContain('summary');
  });

  it('pone la portada y las listas vacías en español, una sola vez', () => {
    const content: RadarContent = { ...(emptyContent('radar') as RadarContent), items: [] };
    const missing = missingFields(content);

    expect(missing.es).toContain('cover');
    expect(missing.es).toContain('items');
    expect(missing.en).not.toContain('cover');
    expect(missing.en).not.toContain('items');
  });

  it('no marca un idioma completo', () => {
    const content = emptyContent('editorial');
    content.title = { es: 'Hola', en: '', pt: '' };

    expect(missingFields(content).es).not.toContain('title');
    expect(missingFields(content).en).toContain('title');
  });
});
