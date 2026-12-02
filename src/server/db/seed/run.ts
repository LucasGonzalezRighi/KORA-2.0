import { loadDatabaseUrl } from '../../cli/env';
import { getDb } from '../client';
import { seedPosts } from './seedPosts';

/** `npm run db:seed` — carga las notas del fixture en la base de `DATABASE_URL`. */
async function main() {
  loadDatabaseUrl();
  const db = getDb();
  if (!db) throw new Error('Falta DATABASE_URL.');

  const { inserted, skipped } = await seedPosts(db);

  console.log(`Cargadas: ${inserted.join(', ') || 'ninguna'}`);
  if (skipped.length > 0) console.log(`Ya estaban (no se tocaron): ${skipped.join(', ')}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
