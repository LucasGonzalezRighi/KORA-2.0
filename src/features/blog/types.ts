import type { CategoryId } from './data/categories';

/**
 * Forma del copy de un artículo en un idioma: lo que consumen los componentes
 * del blog. Sale de la base con `toPostCopy` (`./model`).
 *
 * `template`, `kind` y `relevance` son discriminantes literales: el render
 * elige la plantilla y el medidor con ellos.
 */

/** Tipos de bloque del cuerpo de un artículo editorial. */
export const ARTICLE_BLOCK_KINDS = ['paragraph', 'heading', 'quote'] as const;
export type ArticleBlockKind = (typeof ARTICLE_BLOCK_KINDS)[number];

/** Bloque del cuerpo de un artículo editorial. */
export type ArticleBlock = {
  readonly kind: ArticleBlockKind;
  readonly text: string;
};

/** Paso numerado de "Qué hacer con esto". */
export type ActionStep = {
  readonly title: string;
  readonly description: string;
};

/** Qué tan urgente es una novedad del Radar IA — de más a menos. */
export const RELEVANCE_LEVELS = ['now', 'watch', 'later'] as const;
export type Relevance = (typeof RELEVANCE_LEVELS)[number];

type PostCopyBase = {
  readonly title: string;
  /** Bajada corta para las listas (archivo, home). */
  readonly excerpt: string;
  /** Línea en mayúsculas sobre el titular ("Serie Estandarización · Parte 2 de 4"). */
  readonly kicker: string;
  /** Bajada larga, debajo del titular del artículo. */
  readonly lead: string;
  readonly steps: readonly ActionStep[];
  /** Titular de la suscripción al pie del artículo. */
  readonly subscribeTitle: string;
};

export type EditorialCopy = PostCopyBase & {
  readonly template: 'editorial';
  /** Viñetas de "En resumen". */
  readonly summary: readonly string[];
  readonly body: readonly ArticleBlock[];
};

export type RadarItemCopy = {
  /** Área de la novedad ("Herramientas de oficina"). */
  readonly area: string;
  readonly category: CategoryId;
  readonly title: string;
  readonly description: string;
  readonly relevance: Relevance;
  /** Consejo que acompaña al veredicto ("Probalo esta semana"). */
  readonly advice: string;
};

export type RadarCopy = PostCopyBase & {
  readonly template: 'radar';
  /** Párrafo de "En resumen". */
  readonly summary: string;
  readonly items: readonly RadarItemCopy[];
};

export type PostCopy = EditorialCopy | RadarCopy;

/** Una nota publicada, resuelta para un idioma: lo que muestra el sitio. */
export type BlogPost = {
  readonly slug: string;
  /** Fecha ISO (YYYY-MM-DD) — se formatea según el idioma. */
  readonly publishedAt: string;
  readonly readMinutes: number;
  readonly category: CategoryId;
  readonly cover: string;
  /** La nota que encabeza la portada del blog. */
  readonly featured: boolean;
  readonly copy: PostCopy;
};
