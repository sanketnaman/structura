import React, { useMemo } from 'react';
import { Edges } from '@react-three/drei';
import { DimensionLine } from './DimensionLine';
import { DimensionLabel } from './DimensionLabel';
import { formatNumber } from '../../lib/calculators/common/math';
import type { ConcreteBagSize } from '../../lib/calculators/concrete/tools';
import type { LocaleCode } from '../../lib/i18n/config';

export interface ConcreteBagStackProps {
  length: number;
  width: number;
  thickness: number;
  bagCount: number;
  bagSize: ConcreteBagSize;
  unit?: 'imperial' | 'metric';
  labelLocale?: LocaleCode;
}

interface BagTransform {
  position: [number, number, number];
  rotationY: number;
}

const BAG_COLORS: Record<ConcreteBagSize, { band: string; paper: string }> = {
  '80': { band: '#D97706', paper: '#DFD2BD' },
  '60': { band: '#DC2626', paper: '#E5DAC8' },
  '40': { band: '#0D9488', paper: '#E8E0D2' },
  '30': { band: '#D97706', paper: '#DFD2BD' },
  '25': { band: '#DC2626', paper: '#E5DAC8' },
  '20': { band: '#0D9488', paper: '#E8E0D2' },
};

const MAX_RENDERED_BAGS = 45; // 9 interlocking layers × 5 bags/layer per pallet visual

/**
 * Interactive Three.js 3D model for the Concrete Bag Calculator:
 * renders the parametric concrete slab pour on the left alongside a timber
 * pallet stacked with color-coded concrete mix bags on the right.
 */
export const ConcreteBagStack: React.FC<ConcreteBagStackProps> = ({
  length,
  width,
  thickness,
  bagCount,
  bagSize,
  unit = 'imperial',
  labelLocale = 'en',
}) => {
  const isMetric = unit === 'metric';

  // Slab normalization (shifted left so the slab and bag pallet sit balanced side by side)
  const { visualLength, visualWidth, visualThickness } = useMemo(() => {
    const safeL = Math.max(0.5, Number.isFinite(length) ? length : 10);
    const safeW = Math.max(0.5, Number.isFinite(width) ? width : 10);
    const safeT = Math.max(0.25, Number.isFinite(thickness) ? thickness : 4);

    const maxFootprint = Math.max(safeL, safeW);
    const baseScale = Math.min(3.3 / maxFootprint, 0.35);

    const vL = Math.max(1.2, safeL * baseScale);
    const vW = Math.max(1.0, safeW * baseScale);

    const refThick = isMetric ? 10 : 4;
    const thickRatio = safeT / refThick;
    const vT = Math.max(0.12, Math.min(1.05, 0.32 * Math.pow(thickRatio, 0.75)));

    return { visualLength: vL, visualWidth: vW, visualThickness: vT };
  }, [length, width, thickness, isMetric]);

  const slabCenterX = -1.45;
  const halfL = visualLength / 2;
  const halfW = visualWidth / 2;
  const halfT = visualThickness / 2;

  const palletCenterX = 2.05;
  const palletWidth = 1.65;
  const palletDepth = 1.95;
  const palletTopY = 0.16;

  // Slightly larger geometry for 80lb/30kg vs 60lb/25kg vs 40lb/20kg bags
  const bagScale = useMemo(() => {
    if (bagSize === '80' || bagSize === '30') return { l: 0.72, w: 0.48, h: 0.16 };
    if (bagSize === '60' || bagSize === '25') return { l: 0.66, w: 0.45, h: 0.14 };
    return { l: 0.6, w: 0.42, h: 0.12 };
  }, [bagSize]);

  // 5-bag interlocking pinwheel pattern per pallet layer
  const bagTransforms = useMemo<BagTransform[]>(() => {
    const safeBags = Math.max(0, Math.min(Math.round(bagCount), MAX_RENDERED_BAGS));
    const list: BagTransform[] = [];
    const { l, w, h } = bagScale;

    // 5-bag layer layout relative to pallet center (alternates 180° each layer for realism)
    const baseOffsets: { x: number; z: number; rot: number }[] = [
      { x: -w * 0.56, z: -l * 0.45, rot: 0 },
      { x: w * 0.56, z: -l * 0.45, rot: 0 },
      { x: -l * 0.34, z: l * 0.42, rot: Math.PI / 2 },
      { x: -l * 0.34, z: l * 0.42 + w * 1.06, rot: Math.PI / 2 },
      { x: l * 0.42, z: l * 0.48, rot: 0 },
    ];

    for (let i = 0; i < safeBags; i++) {
      const layer = Math.floor(i / 5);
      const slot = i % 5;
      const flip = layer % 2 === 1 ? -1 : 1;
      const base = baseOffsets[slot];
      const y = palletTopY + h / 2 + layer * (h + 0.008);
      list.push({
        position: [palletCenterX + base.x * flip, y, base.z * flip],
        rotationY: base.rot + (layer % 2 === 1 ? Math.PI : 0),
      });
    }
    return list;
  }, [bagCount, bagScale]);

  const layersCount = Math.ceil(Math.min(Math.max(1, bagCount), MAX_RENDERED_BAGS) / 5);
  const stackTopY = palletTopY + layersCount * (bagScale.h + 0.008) + 0.55;
  const palette = BAG_COLORS[bagSize] ?? BAG_COLORS['80'];

  const lengthLabel = `${formatNumber(length, 2, labelLocale)} ${isMetric ? 'm' : 'ft'}`;
  const widthLabel = `${formatNumber(width, 2, labelLocale)} ${isMetric ? 'm' : 'ft'}`;
  const thicknessLabel = `${formatNumber(thickness, 2, labelLocale)} ${isMetric ? 'cm' : 'in'}`;
  const bagsLabel = `${formatNumber(bagCount, 0, labelLocale)} × ${bagSize} ${isMetric ? 'kg' : 'lb'}`;
  const palletCount = Math.ceil(Math.max(0, bagCount) / 42);
  const bagsSubtext =
    bagCount > MAX_RENDERED_BAGS
      ? `Showing 45 of ${formatNumber(bagCount, 0, labelLocale)} (~${palletCount} pallets)`
      : `${layersCount} layer${layersCount === 1 ? '' : 's'} stacked`;

  return (
    <group>
      {/* === LEFT: CONCRETE SLAB POUR TARGET === */}
      <group position={[slabCenterX, 0, 0]}>
        {/* Compacted Gravel Base */}
        <mesh position={[0, -0.05, 0]} receiveShadow>
          <boxGeometry args={[visualLength + 0.45, 0.1, visualWidth + 0.45]} />
          <meshStandardMaterial color="#4B5563" roughness={0.95} metalness={0.05} />
          <Edges color="#374151" threshold={20} />
        </mesh>

        {/* Poured Concrete Slab */}
        <mesh position={[0, halfT, 0]} castShadow receiveShadow>
          <boxGeometry args={[visualLength, visualThickness, visualWidth]} />
          <meshStandardMaterial color="#9CA3AF" roughness={0.82} metalness={0.08} />
          <Edges color="#475569" threshold={15} />
        </mesh>

        {/* Slab Dimension Lines */}
        <DimensionLine
          start={[-halfL, halfT, halfW + 0.55]}
          end={[halfL, halfT, halfW + 0.55]}
          label={lengthLabel}
          subtext="Length"
          extensionFromStart={[-halfL, halfT, halfW]}
          extensionFromEnd={[halfL, halfT, halfW]}
          labelOffset={[0, 0.3, 0]}
        />
        <DimensionLine
          start={[-halfL - 0.55, halfT, -halfW]}
          end={[-halfL - 0.55, halfT, halfW]}
          label={widthLabel}
          subtext="Width"
          extensionFromStart={[-halfL, halfT, -halfW]}
          extensionFromEnd={[-halfL, halfT, halfW]}
          labelOffset={[-0.25, 0.3, 0]}
        />
        <DimensionLine
          start={[halfL + 0.3, 0, halfW + 0.3]}
          end={[halfL + 0.3, visualThickness, halfW + 0.3]}
          label={thicknessLabel}
          subtext="Thickness"
          extensionFromStart={[halfL, 0, halfW]}
          extensionFromEnd={[halfL, visualThickness, halfW]}
          labelOffset={[0.35, 0, 0]}
        />
      </group>

      {/* === RIGHT: TIMBER PALLET & STACKED CONCRETE BAGS === */}
      <group>
        {/* 3 Timber Pallet Runners (along Z) */}
        {[-palletWidth * 0.4, 0, palletWidth * 0.4].map((rx, idx) => (
          <mesh key={`runner-${idx}`} position={[palletCenterX + rx, 0.055, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.12, 0.11, palletDepth]} />
            <meshStandardMaterial color="#9C7348" roughness={0.9} />
            <Edges color="#6B4C2B" threshold={20} />
          </mesh>
        ))}

        {/* 5 Timber Top Deck Slats (along X) */}
        {[-0.78, -0.39, 0, 0.39, 0.78].map((sz, idx) => (
          <mesh key={`slat-${idx}`} position={[palletCenterX, 0.135, sz]} castShadow receiveShadow>
            <boxGeometry args={[palletWidth, 0.05, 0.24]} />
            <meshStandardMaterial color="#B98D5D" roughness={0.88} />
            <Edges color="#785632" threshold={20} />
          </mesh>
        ))}

        {/* Stacked Concrete Mix Bags */}
        {bagTransforms.map((bag, idx) => (
          <group key={`bag-${idx}`} position={bag.position} rotation={[0, bag.rotationY, 0]}>
            {/* Kraft Paper Bag Body */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[bagScale.w, bagScale.h, bagScale.l]} />
              <meshStandardMaterial color={palette.paper} roughness={0.92} metalness={0.02} />
              <Edges color="#7C6E58" threshold={20} />
            </mesh>
            {/* Color-Coded Label Band */}
            <mesh position={[0, 0.002, 0]}>
              <boxGeometry args={[bagScale.w + 0.006, bagScale.h * 0.52, bagScale.l * 0.44]} />
              <meshStandardMaterial color={palette.band} roughness={0.75} />
            </mesh>
          </group>
        ))}

        {/* Bag Stack Summary Tag */}
        <DimensionLabel
          position={[palletCenterX, stackTopY, 0]}
          text={bagsLabel}
          subtext={bagsSubtext}
          color={palette.band}
        />
      </group>
    </group>
  );
};
