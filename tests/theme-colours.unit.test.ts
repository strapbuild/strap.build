import { describe, expect, it } from 'vitest';
import config from '../tailwind.config';
import { themeColoursFixture } from './fixtures/theme-colours';

describe('theme colours', () => {
  it('match the colour fixture exactly', () => {
    expect(config.theme?.extend?.colors).toEqual(themeColoursFixture);
  });
});
