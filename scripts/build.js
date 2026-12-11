// Builds the static website into dist/ so it can be deployed (Module 06).
// It copies public/ and src/ into dist/ and stamps the version and build
// time into the page, so you can see which build is live.

import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const commit = (process.env.GITHUB_SHA || 'local').slice(0, 7);
const builtAt = new Date().toISOString();

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('public', 'dist', { recursive: true });
cpSync('src', 'dist/src', { recursive: true });

const html = readFileSync('dist/index.html', 'utf8')
  .replace('{{VERSION}}', pkg.version)
  .replace('{{COMMIT}}', commit)
  .replace('{{BUILT_AT}}', builtAt);
writeFileSync('dist/index.html', html);

console.log(`✔ built v${pkg.version} (${commit}) into dist/`);
