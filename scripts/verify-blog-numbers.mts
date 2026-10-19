import { calculateConcreteSlab } from '../src/lib/calculators/quickCalculations';
import { formatNumber } from '../src/lib/calculators/common/math';

console.log('=== Blog number verification (es locale) ===');
console.log('Function used: calculateConcreteSlab (from quickCalculations)');
console.log('Internal yield constant: 0.017 m³ per 80 lb bag (36.3 kg) — from dictionaries.ts line 1036');
console.log('');

const cases = [
  { l: 3, w: 3, t: 8, waste: 0, label: '8 cm base' },
  { l: 3, w: 3, t: 8, waste: 10, label: '8 cm +10%' },
  { l: 3, w: 3, t: 10, waste: 0, label: '10 cm base' },
  { l: 3, w: 3, t: 10, waste: 5, label: '10 cm +5%' },
  { l: 3, w: 3, t: 10, waste: 10, label: '10 cm +10%' },
  { l: 3, w: 3, t: 12, waste: 0, label: '12 cm base' },
  { l: 3, w: 3, t: 12, waste: 10, label: '12 cm +10%' },
  { l: 3, w: 3, t: 15, waste: 0, label: '15 cm base' },
  { l: 3, w: 3, t: 15, waste: 5, label: '15 cm +5%' },
  { l: 3, w: 3, t: 15, waste: 10, label: '15 cm +10%' },
];

for (const c of cases) {
  const r = calculateConcreteSlab(c.l, c.w, c.t, c.waste, true);
  const formatted = formatNumber(r.totalVolumeM3, 2, 'es');
  console.log(`${c.label}: raw=${r.totalVolumeM3}, formatted=${formatted}`);
}

console.log('');
console.log('=== Bag counts (yield 0.017) ===');
const yieldPerBag = 0.017;
const base = 0.9;
const waste10 = 0.99;
console.log('80 lb base:', Math.ceil(base / yieldPerBag), '-> formatted:', formatNumber(Math.ceil(base / yieldPerBag), 0, 'es'));
console.log('80 lb +10%:', Math.ceil(waste10 / yieldPerBag), '-> formatted:', formatNumber(Math.ceil(waste10 / yieldPerBag), 0, 'es'));
console.log('25 kg approx (base):', Math.ceil(base / yieldPerBag) * (36.3/25));
console.log('40 kg approx (base):', Math.ceil(base / yieldPerBag) * (36.3/40));
console.log('50 kg approx (base):', Math.ceil(base / yieldPerBag) * (36.3/50));
