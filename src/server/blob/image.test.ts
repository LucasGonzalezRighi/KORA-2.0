import { describe, expect, it } from 'vitest';

import { detectCoverType } from './image';

const bytes = (...values: number[]) => new Uint8Array([...values, ...new Array(16).fill(0)]);
const ascii = (text: string) => [...text].map((char) => char.charCodeAt(0));

describe('detectCoverType', () => {
  it('reconoce png, jpg y webp por sus primeros bytes', () => {
    expect(detectCoverType(bytes(0x89, ...ascii('PNG'), 0x0d, 0x0a, 0x1a, 0x0a))).toBe('png');
    expect(detectCoverType(bytes(0xff, 0xd8, 0xff, 0xe0))).toBe('jpg');
    expect(detectCoverType(bytes(...ascii('RIFF'), 1, 2, 3, 4, ...ascii('WEBP')))).toBe('webp');
  });

  it('rechaza cualquier otra cosa, diga lo que diga la extensión', () => {
    expect(detectCoverType(bytes(...ascii('GIF89a')))).toBeNull();
    expect(detectCoverType(bytes(...ascii('<svg xmlns')))).toBeNull();
    expect(detectCoverType(bytes(...ascii('RIFF'), 1, 2, 3, 4, ...ascii('WAVE')))).toBeNull();
    expect(detectCoverType(new Uint8Array([0x89, 0x50]))).toBeNull();
  });
});
