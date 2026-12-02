/**
 * Modelo de una nota del blog, sin React: lo comparten el servidor (base,
 * BFF), los comandos (`db:seed`) y el formulario del panel.
 *
 * Es la segunda puerta del feature `blog`, al lado de `index.ts`. Va aparte
 * porque esa otra exporta componentes, y los comandos de Node no pueden
 * cargar React ni `next/image`.
 */
export {
  POST_TEMPLATES,
  emptyContent,
  emptyRadarItem,
  emptyStep,
  emptyText,
  type EditorialContent,
  type LocalizedText,
  type PostContent,
  type PostTemplate,
  type RadarContent,
} from './content';
export { draftContentSchema, publishContentSchema } from './schema';
export { mergeLocales, toPostCopy, type PostContentMeta } from './convert';
export { isValidSlug, slugify, SLUG_MAX_LENGTH } from './slug';
export { estimateReadMinutes } from './readMinutes';
export { missingFields } from './completeness';
