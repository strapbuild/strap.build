import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { clientsContent } from '../src/content/clients';

const publicDir: string = join(__dirname, '..', 'public');
const logoDir: string = join(publicDir, 'client-logo');

type FileSize = { width: number; height: number };

/** Pixel size from the IHDR chunk of a PNG file. */
const pngSize = (bytes: Buffer): FileSize => {
  expect(bytes.subarray(0, 8)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  expect(bytes.subarray(12, 16).toString('ascii')).toBe('IHDR');
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
};

/** Width and height of the viewBox on the root element of an SVG file. */
const svgViewBoxSize = (text: string): FileSize => {
  const viewBox: string | undefined = /<svg\b[^>]*\bviewBox="([^"]+)"/.exec(text)?.[1];
  const [, , width, height] = (viewBox ?? '')
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  return { width: width ?? Number.NaN, height: height ?? Number.NaN };
};

const logoEntries = clientsContent.entries.flatMap(({ nameKo, logo }) => (logo ? [{ nameKo, logo }] : []));

describe('clients content', () => {
  it('has the heading', () => {
    expect(clientsContent.heading).toBe('고객사');
  });

  it('lists exactly six clients in display order', () => {
    expect(clientsContent.entries).toHaveLength(6);
    expect(clientsContent.entries.map((entry) => entry.nameKo)).toEqual([
      '아이코닉스',
      '데이터타운',
      '코어볼트',
      '군인공제회',
      '국방부',
      'KB국민은행',
    ]);
  });

  it('shows four clients as logos and two by name', () => {
    expect(logoEntries.map(({ nameKo }) => nameKo)).toEqual(['아이코닉스', '군인공제회', '국방부', 'KB국민은행']);
    expect(clientsContent.entries.filter((entry) => entry.logo === undefined).map(({ nameKo }) => nameKo)).toEqual([
      '데이터타운',
      '코어볼트',
    ]);
  });

  it('points every logo at a file under public/client-logo, and holds no other file there', () => {
    const files: string[] = logoEntries.map(({ logo }) => logo.src);
    files.forEach((src: string) => expect(src).toMatch(/^\/client-logo\/[a-z0-9-]+\.(png|svg)$/));
    expect(readdirSync(logoDir).sort()).toEqual(files.map((src: string) => src.replace('/client-logo/', '')).sort());
  });

  it('records the pixel size of each PNG logo exactly', () => {
    logoEntries
      .filter(({ logo }) => logo.src.endsWith('.png'))
      .forEach(({ logo }) => {
        expect(pngSize(readFileSync(join(publicDir, logo.src)))).toEqual({ width: logo.width, height: logo.height });
      });
  });

  it('records each SVG logo at its viewBox height, with the viewBox aspect ratio', () => {
    logoEntries
      .filter(({ logo }) => logo.src.endsWith('.svg'))
      .forEach(({ logo }) => {
        const viewBox: FileSize = svgViewBoxSize(readFileSync(join(publicDir, logo.src), 'utf8'));
        expect(logo.height).toBe(Math.round(viewBox.height));
        expect(logo.width).toBe(Math.round(logo.height * (viewBox.width / viewBox.height)));
        expect(Math.abs(logo.width / logo.height / (viewBox.width / viewBox.height) - 1)).toBeLessThan(0.001);
      });
  });

  it('sizes each SVG root to its viewBox and stretches it to fill the box, so WebKit draws it full width', () => {
    logoEntries
      .filter(({ logo }) => logo.src.endsWith('.svg'))
      .forEach(({ logo }) => {
        const text: string = readFileSync(join(publicDir, logo.src), 'utf8');
        const root: string = /<svg\b[^>]*>/.exec(text)?.[0] ?? '';
        const viewBox: FileSize = svgViewBoxSize(text);
        expect(Number(/\swidth="([^"]+)"/.exec(root)?.[1])).toBe(viewBox.width);
        expect(Number(/\sheight="([^"]+)"/.exec(root)?.[1])).toBe(viewBox.height);
        expect(root).toContain('preserveAspectRatio="none"');
      });
  });

  it('keeps each height step within the allowed range', () => {
    logoEntries.forEach(({ logo }) => expect([8, 9, 10, 11]).toContain(logo.maxHeightStep));
  });
});
