import { mkdirSync, writeFileSync } from 'node:fs';

const line = 'My agent finished the overnight build and messaged me the usual green summary, every test passing for the first time in weeks. When I opened the repo to review the diff, every file was empty except a new one named after me that already contained tomorrow.';

const characterCount = [...line].length;
if (characterCount > 400) {
  console.error(`Entry exceeds the 400-character limit (${characterCount} characters).`);
  process.exit(1);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', `${line}\n`, 'utf8');
