#!/usr/bin/env node
// Verification script: checks blog image placeholders and prints warnings.
import { existsSync, readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const publicDir = path.resolve('public/images/blog');
const placeholders = [
  'es-losa-3x3-m-hero.webp',
  'es-losa-3x3-m-calculo.webp',
  'es-losa-3x3-m-premezclado-vs-sacos.webp',
];

let warnings = 0;
for (const name of placeholders) {
  const filePath = path.join(publicDir, name);
  if (!existsSync(filePath)) {
    console.warn('MISSING placeholder:', name);
    warnings++;
    continue;
  }
  // Check if file is a flat gray placeholder (simple heuristic: very small size or uniform color)
  // For now, just confirm it exists and print a reminder.
  console.log('Placeholder exists:', name, '- // TODO(replace placeholder image)');
}
if (warnings === 0) {
  console.log('All placeholder images present. Remember to replace before publishing.');
} else {
  console.error('Some placeholder images missing!');
  process.exit(1);
}
