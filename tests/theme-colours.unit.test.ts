import { describe, expect, it } from 'vitest';
import config from '../tailwind.config';
import { themeColoursFixture } from './fixtures/theme-colours';

describe('theme colours', () => {
  it('match the colour fixture exactly, plus the three colour keywords', () => {
    expect(config.theme?.colors).toEqual({
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      ...themeColoursFixture,
    });
  });
});
