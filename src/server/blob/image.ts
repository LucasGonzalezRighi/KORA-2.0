/** Formatos de portada que acepta el panel, con su tipo MIME. */
export const COVER_CONTENT_TYPES = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
} as const;

export type CoverType = keyof typeof COVER_CONTENT_TYPES;

/** Tope de una portada: el cuerpo de una función de Vercel admite 4,5 MB. */
export const COVER_MAX_BYTES = 4 * 1024 * 1024;

const startsWith = (bytes: Uint8Array, signature: readonly number[], offset = 0) =>
  signature.every((value, index) => bytes[offset + index] === value);

const ascii = (text: string) => [...text].map((char) => char.charCodeAt(0));

/**
 * El formato real de un archivo, por sus primeros bytes. El tipo y la
 * extensión que manda el navegador los elige quien sube el archivo, así que
 * no alcanzan.
 */
export function detectCoverType(bytes: Uint8Array): CoverType | null {
  if (startsWith(bytes, [0x89, ...ascii('PNG'), 0x0d, 0x0a, 0x1a, 0x0a])) return 'png';
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return 'jpg';
  if (startsWith(bytes, ascii('RIFF')) && startsWith(bytes, ascii('WEBP'), 8)) return 'webp';
  return null;
}
