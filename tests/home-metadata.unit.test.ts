import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { homeMetadata, shareImage, siteOrigin } from '../src/content/home-metadata';

const readPngSize = (filePath: string): { width: number; height: number } => {
  const bytes: Buffer = readFileSync(filePath);
  expect(bytes.subarray(1, 4).toString('ascii')).toBe('PNG');
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
};

describe('home metadata', () => {
  it('sets a non-empty title, search description and share texts', () => {
    expect(homeMetadata.title).toEqual(expect.any(String));
    expect(String(homeMetadata.title).length).toBeGreaterThan(0);
    expect(homeMetadata.description?.length).toBeGreaterThan(0);
    expect(homeMetadata.openGraph?.title).toEqual(expect.any(String));
    expect(homeMetadata.openGraph?.description?.length).toBeGreaterThan(0);
    expect(homeMetadata.openGraph?.siteName?.length).toBeGreaterThan(0);
  });

  it('resolves relative URLs against the site origin', () => {
    expect(homeMetadata.metadataBase?.href).toBe(`${siteOrigin}/`);
  });

  it('points at a share image file whose pixel size matches the declared size', () => {
    const size = readPngSize(join(__dirname, '..', 'public', shareImage.path));
    expect(size).toEqual({ width: shareImage.width, height: shareImage.height });
  });
});
