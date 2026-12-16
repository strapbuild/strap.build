import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

const lintMessages = async (filePath: string, code: string): Promise<string[]> => {
  const eslint = new ESLint({
    cwd: process.cwd(),
    overrideConfig: { parserOptions: { project: null }, rules: { '@typescript-eslint/no-floating-promises': 'off' } },
  });
  const [result] = await eslint.lintText(code, { filePath });
  return (result?.messages ?? []).map((message) => message.message);
};

const pageFile = 'src/components/probe.tsx';

describe('no raw values in src', () => {
  it('rejects arbitrary Tailwind values and raw colours and accepts theme tokens', async () => {
    const accepted = await lintMessages(pageFile, 'export const ok = <p className="w-24 md:px-10 bg-brand/20 text-small" />;\n');
    const arbitrary = await lintMessages(pageFile, 'export const bad = <p className="w-[13px]" />;\n');
    const arbitraryVariant = await lintMessages(pageFile, 'export const bad = <p className="md:[&>svg]:w-4" />;\n');
    const arbitraryTemplate = await lintMessages(pageFile, 'export const bad = (flag: boolean) => `p-4 ${flag ? "top-[3px]" : ""}`;\n');
    const hexColour = await lintMessages(pageFile, 'export const bad = <svg fill="#0D4ABC" />;\n');
    const colourFunction = await lintMessages(pageFile, 'export const bad = <p style={{ color: "rgb(1, 2, 3)" }} />;\n');
    const ambiguousField = await lintMessages(pageFile, 'export const bad = <input className="text-field" />;\n');
    const anchor = await lintMessages(pageFile, 'export const ok = <a href="#inquiry-form" />;\n');

    expect(accepted).toEqual([]);
    expect(anchor).toEqual([]);
    expect(arbitrary).toEqual(['Arbitrary bracketed Tailwind value: use a theme token.']);
    expect(arbitraryVariant).toEqual(['Arbitrary bracketed Tailwind value: use a theme token.']);
    expect(arbitraryTemplate).toEqual(['Arbitrary bracketed Tailwind value: use a theme token.']);
    expect(hexColour).toEqual(['Raw hex colour: use a colour token from the theme.']);
    expect(colourFunction).toEqual(['Raw colour function: use a colour token from the theme.']);
    expect(ambiguousField).toHaveLength(1);
  });
});
