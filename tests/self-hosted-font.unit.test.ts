import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root: string = join(__dirname, '..');
const globalsCss: string = readFileSync(join(root, 'src', 'app', 'globals.css'), 'utf8');

const importedPaths = (css: string): string[] =>
  [...css.matchAll(/@import\s+(?:url\()?\s*['"]?([^'")\s;]+)/g)].map((match) => match[1] ?? '');

const fontSheetPath: string = join(root, 'node_modules', 'pretendard', 'dist', 'web', 'variable', 'pretendardvariable-dynamic-subset.css');

describe('self-hosted font', () => {
  it('imports no stylesheet from another host', () => {
    expect(globalsCss).not.toMatch(/https?:\/\//);
    expect(importedPaths(globalsCss)).toEqual(['pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css']);
  });

  it('pins the font package to one exact version', () => {
    const manifest: { dependencies?: Record<string, string> } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    expect(manifest.dependencies?.pretendard).toBe('1.3.9');
  });

  it('uses a dynamic-subset sheet whose faces swap and load local font files', () => {
    const fontSheet: string = readFileSync(fontSheetPath, 'utf8');
    const faces: string[] = fontSheet.match(/@font-face\s*{[^}]*}/g) ?? [];
    expect(faces.length).toBeGreaterThan(1);
    faces.forEach((face: string) => {
      expect(face).toContain("font-family: 'Pretendard Variable'");
      expect(face).toContain('font-display: swap');
      expect(face).toContain('unicode-range:');
      const fileUrl: string = face.match(/url\(([^)]+)\)/)?.[1] ?? '';
      expect(fileUrl).toMatch(/^\.\/.+\.woff2$/);
      expect(existsSync(join(dirname(fontSheetPath), fileUrl))).toBe(true);
    });
  });
});
