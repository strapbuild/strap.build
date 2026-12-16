import { describe, expect, it } from 'vitest';
import config from '../tailwind.config';

describe('theme breakpoints', () => {
  it('replace the defaults with the four project breakpoints', () => {
    expect(config.theme?.screens).toEqual({ sm: '381px', md: '721px', lg: '981px', xl: '1181px' });
  });
});
