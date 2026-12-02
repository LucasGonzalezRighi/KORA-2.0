import path from 'node:path';

import { defineConfig } from 'vitest/config';

/**
 * Pruebas de la lógica que no es React: el modelo de las notas, la base (con
 * PGlite en memoria) y la autenticación. Los componentes se verifican en el
 * navegador.
 */
export default defineConfig({
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
