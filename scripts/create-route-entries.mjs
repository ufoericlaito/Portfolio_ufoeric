import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

// Keep in sync with the top-level BrowserRouter routes in src/App.tsx.
const routes = ['About', 'Contact', 'Gallery', 'Game_Demo', 'Media', 'Projects', 'Rendering', 'Work_Experience'];
const dist = process.argv[2] ?? 'dist';
for (const route of routes) {
  const directory = join(dist, route);
  await mkdir(directory, { recursive: true });
  await copyFile(join(dist, 'index.html'), join(directory, 'index.html'));
}
console.log('Created ' + routes.length + ' static route entry points.');
