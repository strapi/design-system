import { readdir, readFile } from 'fs/promises';
import { join } from 'path';

const SHADCN_OVERLAY_BLUR = 'supports-backdrop-filter:backdrop-blur';

describe('the shadcn defaults that the Strapi design does not want', () => {
  // shadcn blurs the page behind each overlay (e.g., Dialog, Drawer, Sheet), but the Strapi design has no blur.
  // `npx shadcn add` writes the blur class again for a new or overwritten overlay.
  it('keeps the default overlay blur of shadcn out of every component', async () => {
    const files = (await readdir(__dirname)).filter((file) => file.endsWith('.tsx') && !file.endsWith('.test.tsx'));
    const sources = await Promise.all(files.map((file) => readFile(join(__dirname, file), 'utf8')));
    const filesWithBlur = files.filter((_, index) => sources[index].includes(SHADCN_OVERLAY_BLUR));

    expect(filesWithBlur).toEqual([]);
  });
});
