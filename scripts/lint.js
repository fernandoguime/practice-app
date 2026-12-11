// A tiny, dependency-free linter so CI has something real to check.
// Real projects use ESLint (https://eslint.org); the idea in CI is the same:
// run a command, and a non-zero exit code fails the build.
//
// Rules:
//   1. Every .js file must have valid syntax (node --check)
//   2. No `debugger` statements
//   3. No trailing whitespace
//   4. No tab characters (we indent with spaces)

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOTS = ['src', 'test', 'scripts'];

function listJsFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listJsFiles(path);
    return path.endsWith('.js') ? [path] : [];
  });
}

const problems = [];

for (const file of ROOTS.flatMap(listJsFiles)) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    problems.push(`${file}: syntax error\n${err.stderr}`);
    continue;
  }

  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      const where = `${file}:${i + 1}`;
      if (/\bdebugger\b/.test(line) && !line.includes('`debugger`')) {
        problems.push(`${where}: remove the debug breakpoint statement`);
      }
      if (/[ \t]+$/.test(line)) problems.push(`${where}: trailing whitespace`);
      if (line.includes('\t')) problems.push(`${where}: use spaces, not tabs`);
    });
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\n✖ ${problems.length} lint problem(s)`);
  process.exit(1);
}

console.log('✔ lint passed');
