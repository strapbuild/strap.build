import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp, { type Sharp } from 'sharp';

/**
 * Encodes the founder portrait into the served files.
 * Only two operations are allowed on the photo: downscaling and format conversion.
 * No crop, filter, sharpening or colour change; the page crops it with CSS.
 */

type PhotoFormat = 'avif' | 'webp' | 'jpg';

type PhotoOutput = { width: number; format: PhotoFormat };

const sourcePath: string = join(process.cwd(), 'assets', 'founder-photo.png');
const outputDirectory: string = join(process.cwd(), 'public', 'images');

const outputs: readonly PhotoOutput[] = [
  { width: 640, format: 'avif' },
  { width: 1024, format: 'avif' },
  { width: 640, format: 'webp' },
  { width: 1024, format: 'webp' },
  { width: 1024, format: 'jpg' },
];

const outputFileName = ({ width, format }: PhotoOutput): string => `founder-photo-${width}.${format}`;

const encodeAs = (image: Sharp, format: PhotoFormat): Sharp => {
  switch (format) {
    case 'avif':
      return image.avif({ quality: 60, effort: 6 });
    case 'webp':
      return image.webp({ quality: 82 });
    case 'jpg':
      return image.jpeg({ quality: 85, mozjpeg: true });
  }
};

const encodeOne = async (output: PhotoOutput): Promise<string> => {
  const resized = sharp(sourcePath).resize({ width: output.width, withoutEnlargement: true });
  const info = await encodeAs(resized, output.format).toFile(join(outputDirectory, outputFileName(output)));
  return `${outputFileName(output)} ${info.width}x${info.height} ${info.size} bytes`;
};

const main = async (): Promise<void> => {
  await mkdir(outputDirectory, { recursive: true });
  for (const output of outputs) {
    console.log(await encodeOne(output));
  }
};

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
