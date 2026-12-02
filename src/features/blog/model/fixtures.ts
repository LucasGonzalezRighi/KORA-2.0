import { emptyContent, type EditorialContent, type RadarContent } from './content';
import type { LocalizedText } from './schema';

/**
 * Solo para pruebas: notas completas en los 3 idiomas, listas para publicar.
 * `label` cambia todos los textos, para distinguir una versión de otra.
 */
const text = (value: string): LocalizedText => ({ es: value, en: value, pt: value });

export function completeEditorial(label = 'Texto'): EditorialContent {
  return {
    ...(emptyContent('editorial') as EditorialContent),
    cover: '/images/blog-cover.png',
    kicker: text(`${label} volanta`),
    title: text(`${label} título`),
    excerpt: text(`${label} bajada`),
    lead: text(`${label} bajada larga`),
    subscribeTitle: text(`${label} suscripción`),
    summary: [text(`${label} idea`)],
    body: [{ kind: 'paragraph', text: text(`${label} párrafo`) }],
    steps: [{ title: text(`${label} paso`), description: text(`${label} detalle`) }],
  };
}

export function completeRadar(label = 'Texto'): RadarContent {
  return {
    ...(emptyContent('radar') as RadarContent),
    cover: '/images/blog-cover.png',
    kicker: text(`${label} volanta`),
    title: text(`${label} título`),
    excerpt: text(`${label} bajada`),
    lead: text(`${label} bajada larga`),
    subscribeTitle: text(`${label} suscripción`),
    summary: text(`${label} resumen`),
    items: [
      {
        area: text(`${label} área`),
        category: 'automatizacion',
        title: text(`${label} novedad`),
        description: text(`${label} descripción`),
        relevance: 'now',
        advice: text(`${label} consejo`),
      },
    ],
    steps: [{ title: text(`${label} paso`), description: text(`${label} detalle`) }],
  };
}
