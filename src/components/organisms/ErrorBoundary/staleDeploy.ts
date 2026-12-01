/**
 * Errores de "deploy viejo": la pestaña quedó con el JS de una versión anterior
 * del sitio y, al pedir un pedazo que ya no existe en el servidor, falla.
 *
 * Pasa justo después de publicar: alcanza con tener la página abierta mientras
 * sale el deploy nuevo. No hay nada roto en el código; recargar trae la versión
 * nueva entera y la página vuelve a funcionar.
 */
const STALE_DEPLOY_PATTERNS = [
  /ChunkLoadError/,
  /Loading (CSS )?chunk [\w-]+ failed/i,
  /Failed to fetch dynamically imported module/i,
  /Importing a module script failed/i,
] as const;

/** Dónde se anota la última recarga automática (timestamp en ms). */
const RELOAD_KEY = 'kora:stale-deploy-reload';

/**
 * Ventana en la que no se vuelve a recargar sola. Si después de recargar el
 * error sigue, ya no es un deploy viejo: recargar de nuevo sería un bucle.
 */
const RELOAD_WINDOW_MS = 30_000;

export function isStaleDeployError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const text = `${error.name} ${error.message}`;
  return STALE_DEPLOY_PATTERNS.some((pattern) => pattern.test(text));
}

/** Recarga la página, salvo que ya se haya recargado sola hace poco. */
export function reloadOnce(): void {
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_KEY) ?? 0);
    if (Date.now() - last < RELOAD_WINDOW_MS) return;
    window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    // Sin `sessionStorage` (navegación privada estricta) no hay cómo cortar un
    // bucle de recargas: se queda la pantalla de error, que tiene su botón.
    return;
  }
  window.location.reload();
}
