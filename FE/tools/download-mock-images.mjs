// Downloads the product photos of the mock data to mock-images/ (ignored by git).
// They belong to their authors, listed in product-images.json: use them only for
// local development, never in the repo or in production.
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const folder = join(root, 'mock-images');
const list = join(root, 'src/app/features/product/mocks/product-images.json');
const images = JSON.parse(await readFile(list, 'utf8'));

await mkdir(folder, { recursive: true });
let failures = 0;
for (const [slug, { url }] of Object.entries(images)) {
  const file = join(folder, `${slug}.jpg`);
  if (existsSync(file)) {
    continue;
  }
  const response = await fetch(url, { headers: { 'User-Agent': 'mock-image-download/1.0' } });
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) {
    failures++;
    console.error(`${slug}: HTTP ${response.status}`);
    continue;
  }
  await writeFile(file, Buffer.from(await response.arrayBuffer()));
}
console.log(`Done: ${Object.keys(images).length - failures} images, ${failures} failed.`);
process.exitCode = failures ? 1 : 0;
