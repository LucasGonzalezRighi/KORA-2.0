import { describe, expect, it } from 'vitest';

import { dateInTimeZone } from './today';

describe('dateInTimeZone', () => {
  it('da la fecha de Buenos Aires aunque en UTC ya sea el día siguiente', () => {
    const lateAtNight = new Date('2026-12-02T01:30:00Z'); // 22:30 del 1 en Buenos Aires

    expect(dateInTimeZone(lateAtNight, 'America/Argentina/Buenos_Aires')).toBe('2026-12-01');
  });

  it('usa el formato YYYY-MM-DD', () => {
    expect(dateInTimeZone(new Date('2026-03-05T15:00:00Z'), 'UTC')).toBe('2026-03-05');
  });
});
