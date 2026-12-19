import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { RESULTS, QUESTIONS } from './src/data.js';

const css = readFileSync(new URL('./src/style.css', import.meta.url), 'utf8');

// 1) style.js for the Worker (CSS as a JS string)
writeFileSync(new URL('./src/style.js', import.meta.url), `export const CSS = ${JSON.stringify(css)};\n`);

// 2) public/index.html from the template
const tpl = readFileSync(new URL('./src/index.template.html', import.meta.url), 'utf8');
const data = JSON.stringify({ results: RESULTS, questions: QUESTIONS });
const html = tpl.replace('{{CSS}}', () => css).replace('{{DATA}}', () => data);
mkdirSync(new URL('./public', import.meta.url), { recursive: true });
writeFileSync(new URL('./public/index.html', import.meta.url), html);

console.log('built public/index.html', html.length, 'bytes; style.js', css.length, 'bytes');
