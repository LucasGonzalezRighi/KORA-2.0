import { describe, expect, it } from 'vitest';

import { coversToDelete, isOwnedCover } from './covers';

const blob = (path: string) => `https://abc123.public.blob.vercel-storage.com${path}`;

describe('isOwnedCover', () => {
  it('reconoce una portada de Blob del entorno actual', () => {
    expect(isOwnedCover(blob('/blog/production/a.jpg'), 'production')).toBe(true);
  });

  it('no toma como propia una portada de otro entorno', () => {
    expect(isOwnedCover(blob('/blog/production/a.jpg'), 'preview')).toBe(false);
  });

  it('nunca toma como propia una imagen local', () => {
    expect(isOwnedCover('/images/blog-cover.png', 'production')).toBe(false);
  });

  it('no acepta otro host aunque el path coincida', () => {
    expect(isOwnedCover('https://evil.com/blog/production/a.jpg', 'production')).toBe(false);
  });
});

describe('coversToDelete', () => {
  it('borra la portada reemplazada', () => {
    const before = { draft: blob('/blog/production/a.jpg') };
    const after = { draft: blob('/blog/production/b.jpg') };

    expect(coversToDelete(before, after, 'production')).toEqual([blob('/blog/production/a.jpg')]);
  });

  it('no borra una portada que la versión publicada sigue usando', () => {
    const before = {
      draft: blob('/blog/production/a.jpg'),
      published: blob('/blog/production/a.jpg'),
    };
    const after = {
      draft: blob('/blog/production/b.jpg'),
      published: blob('/blog/production/a.jpg'),
    };

    expect(coversToDelete(before, after, 'production')).toEqual([]);
  });

  it('borra todo lo propio al borrar la nota, sin repetir', () => {
    const before = {
      draft: blob('/blog/production/a.jpg'),
      published: blob('/blog/production/a.jpg'),
    };

    expect(coversToDelete(before, {}, 'production')).toEqual([blob('/blog/production/a.jpg')]);
  });

  it('nunca devuelve imágenes locales', () => {
    expect(coversToDelete({ draft: '/images/blog-cover.png' }, {}, 'production')).toEqual([]);
  });

  it('en preview no borra portadas de producción', () => {
    expect(coversToDelete({ draft: blob('/blog/production/a.jpg') }, {}, 'preview')).toEqual([]);
  });
});
