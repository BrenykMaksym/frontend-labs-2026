import { copyFile, mkdir, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const index = new URL('index.html', dist);
const routes = ['traffic-light', 'stats', 'login', 'control', 'f1-traffic-light'];

for (const route of routes) {
  const directory = new URL(route + '/', dist);
  await mkdir(directory, { recursive: true });
  await copyFile(index, new URL('index.html', directory));
}

await copyFile(index, new URL('404.html', dist));
await writeFile(new URL('.nojekyll', dist), '');
