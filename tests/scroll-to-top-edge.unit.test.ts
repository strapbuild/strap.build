import { describe, expect, it } from 'vitest';
import { REDUCED_MOTION_MEDIA_QUERY, topEdgeScrollOptions } from '../src/lib/scroll/scroll-to-top-edge';

describe('scroll to top edge', () => {
  it('moves smoothly to the top edge by default', () => {
    expect(topEdgeScrollOptions(false)).toEqual({ block: 'start', behavior: 'smooth' });
  });

  it('moves instantly to the top edge under reduced motion', () => {
    expect(topEdgeScrollOptions(true)).toEqual({ block: 'start', behavior: 'auto' });
  });

  it('reads the reduced motion preference of the system', () => {
    expect(REDUCED_MOTION_MEDIA_QUERY).toBe('(prefers-reduced-motion: reduce)');
  });
});
