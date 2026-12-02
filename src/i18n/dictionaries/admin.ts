/**
 * Textos del panel de administración del blog (`/admin`).
 *
 * Excepción deliberada a "un diccionario por idioma": el panel es una
 * herramienta interna del equipo de Kora y está solo en español. Por eso no
 * forma parte del tipo `Dictionary`, que exige es/en/pt.
 */
export const adminCopy = {
  preview: {
    label: 'Vista previa del borrador · solo la ve el equipo de Kora',
    exit: 'Salir de la vista previa',
  },
} as const;
