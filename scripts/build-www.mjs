// Copies the web app into www/, the folder Capacitor packs into the Android app.
import { rmSync, mkdirSync, cpSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', 'icons']) cpSync(f, `www/${f}`, { recursive: true });
console.log('Built www/');
