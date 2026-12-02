import { z } from 'zod';

import { draftContentSchema } from '@/features/blog/model';

/**
 * Cuerpos de los pedidos del panel sobre una nota. Todos llevan la `version`
 * que el editor tiene cargada: el repositorio rechaza la escritura si la nota
 * cambió desde entonces.
 */

const version = z.number().int().nonnegative();

export const saveRequestSchema = z.object({
  slug: z.string(),
  content: draftContentSchema,
  version,
});

export const versionRequestSchema = z.object({ version });
