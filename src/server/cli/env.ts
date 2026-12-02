import { loadEnvConfig } from '@next/env';

/**
 * Para los comandos (`db:migrate`, `db:seed`, `admin:usuario`): carga las
 * mismas variables que Next (`.env.local`, etc.; las del shell ganan) y
 * devuelve la `DATABASE_URL`.
 *
 * Muestra a qué base se va a escribir antes de hacerlo, para que apuntar a
 * producción sin querer se note. Sin `DATABASE_URL`, corta con error.
 */
export function loadDatabaseUrl(): string {
  loadEnvConfig(process.cwd());

  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error('Falta DATABASE_URL. Cargala en .env.local o en la variable de entorno.');
    process.exit(1);
  }

  console.log(`Base: ${new URL(url).host}`);
  return url;
}
