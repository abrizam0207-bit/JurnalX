import { cp, mkdir, rm } from 'node:fs/promises';

const files = [
  'index.html',
  'firebase-config.js',
  'jurnalx.png',
  'manifest.webmanifest',
  'service-worker.js',
];
await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });
for (const file of files) await cp(file, `www/${file}`);
console.log('JurnalX web assets copied to www/.');
