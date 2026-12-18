import { roundTo } from '../common/math';

/**
 * Pure calculation engines for the four concrete utility calculators:
 * bag count, project cost, footing/Sonotube volume and concrete weight.
 *
 * Inputs follow the same convention as the slab calculator: imperial lengths
 * in feet, widths in feet, thickness in inches; metric lengths and widths in
 * meters, thickness in centimeters. Small members (footing width/depth,
 * Sonotube diameter) stay in inches or centimeters in both systems so the
 * fields match how plans and formwork are actually dimensioned.
 */

export type ConcreteBagSize = '40' | '60' | '80' | '20' | '25' | '30';
export type ConcreteMixType = 'normal' | 'reinforced' | 'lightweight';
export type FootingMode = 'sonotube' | 'trench';

export const IMPERIAL_BAG_YIELDS_FT3: Record<'40' | '60' | '80', number> = {
  '40': 0.3,
  '60': 0.45,
  '80': 0.6,
};

export const METRIC_BAG_YIELDS_M3: Record<'20' | '25' | '30', number> = {
  '20': 0.009,
  '25': 0.011,
  '30': 0.013,
};

/** Density in lb/ft³ (imperial) and kg/m³ (metric). */
export const CONCRETE_MIX_DENSITY: Record<
  ConcreteMixType,
  { imperialLbFt3: number; metricKgM3: number }
> = {
  normal: { imperialLbFt3: 145, metricKgM3: 2320 },
  reinforced: { imperialLbFt3: 150, metricKgM3: 2400 },
  lightweight: { imperialLbFt3: 110, metricKgM3: 1760 },
};

function safe(value: number): number {
  return Math.max(0, Number.isFinite(value) ? value : 0);
}

export interface SlabVolume {
  baseFt3: number;
  baseYd3: number;
  baseM3: number;
  totalFt3: number;
  totalYd3: number;
  totalM3: number;
  areaFt2: number;
  areaM2: number;
  wastePercent: number;
}

/** Rectangular slab/pad volume with waste allowance and surface area. */
export function slabVolume(
  length: number,
  width: number,
  thickness: number,
  wastePercent: number,
  isMetric: boolean,
): SlabVolume {
  const l = safe(length);
  const w = safe(width);
  const t = safe(thickness);
  const waste = safe(wastePercent);

  let baseFt3: number;
  let areaFt2: number;
  if (isMetric) {
    const baseM3 = l * w * (t / 100);
    baseFt3 = baseM3 * 35.3146667;
    areaFt2 = l * w * 10.7639104;
  } else {
    baseFt3 = l * w * (t / 12);
    areaFt2 = l * w;
  }
  const baseM3 = baseFt3 * 0.0283168466;
  const baseYd3 = baseFt3 / 27;
  const factor = 1 + waste / 100;

  return {
    baseFt3: roundTo(baseFt3, 2),
    baseYd3: roundTo(baseYd3, 2),
    baseM3: roundTo(baseM3, 2),
    totalFt3: roundTo(baseFt3 * factor, 2),
    totalYd3: roundTo(baseYd3 * factor, 2),
    totalM3: roundTo(baseM3 * factor, 2),
    areaFt2: roundTo(areaFt2, 2),
    areaM2: roundTo(areaFt2 * 0.09290304, 2),
    wastePercent: waste,
  };
}

/** Number of bags of one size required for a volume. */
export function bagsForVolume(
  totalFt3: number,
  totalM3: number,
  isMetric: boolean,
  bagSize: ConcreteBagSize,
): number {
  if (isMetric) {
    const yieldM3 = METRIC_BAG_YIELDS_M3[bagSize as '20' | '25' | '30'];
    if (!yieldM3) return 0;
    return totalM3 > 0 ? Math.ceil(totalM3 / yieldM3) : 0;
  }
  const yieldFt3 = IMPERIAL_BAG_YIELDS_FT3[bagSize as '40' | '60' | '80'];
  if (!yieldFt3) return 0;
  return totalFt3 > 0 ? Math.ceil(totalFt3 / yieldFt3) : 0;
}

export interface CostResult {
  materialCost: number;
  laborCost: number;
  totalCost: number;
  costPerArea: number;
  area: number;
}

/** Material + labor cost from a slab volume and unit prices. */
export function concreteCostEstimate(params: {
  volumeFt3: number;
  volumeYd3: number;
  volumeM3: number;
  areaFt2: number;
  areaM2: number;
  isMetric: boolean;
  supply: 'ready-mix' | 'bags';
  unitPrice: number;
  bagSize: ConcreteBagSize;
  laborPerArea: number;
}): CostResult {
  const {
    volumeFt3,
    volumeYd3,
    volumeM3,
    areaFt2,
    areaM2,
    isMetric,
    supply,
    bagSize,
    laborPerArea,
  } = params;
  const price = safe(params.unitPrice);
  const laborRate = safe(laborPerArea);

  let materialCost = 0;
  if (supply === 'ready-mix') {
    materialCost = isMetric ? volumeM3 * price : volumeYd3 * price;
  } else {
    const bags = bagsForVolume(volumeFt3, volumeM3, isMetric, bagSize);
    materialCost = bags * price;
  }

  const area = isMetric ? areaM2 : areaFt2;
  const laborCost = area * laborRate;
  const totalCost = materialCost + laborCost;

  return {
    materialCost: roundTo(materialCost, 2),
    laborCost: roundTo(laborCost, 2),
    totalCost: roundTo(totalCost, 2),
    costPerArea: area > 0 ? roundTo(totalCost / area, 2) : 0,
    area: roundTo(area, 2),
  };
}

export interface FootingResult {
  perUnitFt3: number;
  perUnitM3: number;
  totalFt3: number;
  totalM3: number;
  totalYd3: number;
  units: number;
}

/**
 * Volume of round Sonotube piers or rectangular trench footings, including
 * the waste allowance and unit count.
 */
export function footingVolume(params: {
  mode: FootingMode;
  isMetric: boolean;
  length: number;
  width: number;
  depth: number;
  diameter: number;
  units: number;
  wastePercent: number;
}): FootingResult {
  const { mode, isMetric } = params;
  const units = Math.max(1, Math.floor(safe(params.units) || 1));
  const waste = safe(params.wastePercent);
  const factor = 1 + waste / 100;

  let perUnitFt3 = 0;
  if (mode === 'sonotube') {
    const diameter = safe(params.diameter);
    const depth = safe(params.depth);
    if (isMetric) {
      // diameter cm, depth m
      const dM = diameter / 100;
      perUnitFt3 = (Math.PI / 4) * dM * dM * depth * 35.3146667;
    } else {
      // diameter in, depth ft
      const dFt = diameter / 12;
      perUnitFt3 = (Math.PI / 4) * dFt * dFt * depth;
    }
  } else {
    const length = safe(params.length);
    const width = safe(params.width);
    const depth = safe(params.depth);
    if (isMetric) {
      // length m, width cm, depth cm
      const volumeM3 = length * (width / 100) * (depth / 100);
      perUnitFt3 = volumeM3 * 35.3146667;
    } else {
      // length ft, width in, depth in
      perUnitFt3 = length * (width / 12) * (depth / 12);
    }
  }

  const totalFt3 = perUnitFt3 * units * factor;
  const totalM3 = totalFt3 * 0.0283168466;

  return {
    perUnitFt3: roundTo(perUnitFt3, 2),
    perUnitM3: roundTo(perUnitFt3 * 0.0283168466, 3),
    totalFt3: roundTo(totalFt3, 2),
    totalM3: roundTo(totalM3, 2),
    totalYd3: roundTo(totalFt3 / 27, 2),
    units,
  };
}

export interface WeightResult {
  volumeFt3: number;
  volumeYd3: number;
  volumeM3: number;
  weightLb: number;
  weightShortTons: number;
  weightKg: number;
  weightTonnes: number;
  densityLbFt3: number;
  densityKgM3: number;
}

/** Weight of fresh concrete for a slab volume and mix type. */
export function concreteWeight(params: {
  volumeFt3: number;
  mix: ConcreteMixType;
}): WeightResult {
  const density = CONCRETE_MIX_DENSITY[params.mix];
  const volumeFt3 = safe(params.volumeFt3);
  const weightLb = volumeFt3 * density.imperialLbFt3;
  return {
    volumeFt3: roundTo(volumeFt3, 2),
    volumeYd3: roundTo(volumeFt3 / 27, 2),
    volumeM3: roundTo(volumeFt3 * 0.0283168466, 2),
    weightLb: roundTo(weightLb, 0),
    weightShortTons: roundTo(weightLb / 2000, 2),
    weightKg: roundTo(weightLb * 0.45359237, 0),
    weightTonnes: roundTo((weightLb * 0.45359237) / 1000, 2),
    densityLbFt3: density.imperialLbFt3,
    densityKgM3: density.metricKgM3,
  };
}
