import { describe, expect, it } from 'vitest';
import resolveConfig from 'tailwindcss/resolveConfig';
import config from '../tailwind.config';

describe('theme tokens only', () => {
  it('has no default palette colour and no default font size, and keeps the field tokens', () => {
    const { colors, fontSize } = resolveConfig(config).theme;

    for (const defaultColour of ['red', 'gray', 'white', 'black', 'blue', 'slate']) {
      expect(colors).not.toHaveProperty(defaultColour);
    }
    for (const defaultSize of ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '9xl']) {
      expect(fontSize).not.toHaveProperty(defaultSize);
    }
    expect(fontSize).toHaveProperty('field-value');
    expect(colors).toHaveProperty('field', '#C5CEDB');
    expect(fontSize).not.toHaveProperty('field');
    expect(colors).not.toHaveProperty('field-value');
  });
});
