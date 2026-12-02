const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * ¿Es un UUID? Los ids llegan de la URL o de la cookie: uno mal formado no
 * existe, y así no llega a Postgres, que tiraría error en lugar de no
 * encontrar nada.
 */
export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}
