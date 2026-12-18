import React, { useMemo } from 'react';
import { Edges } from '@react-three/drei';
import { DimensionLine } from './DimensionLine';
import { DimensionLabel } from './DimensionLabel';
import { formatNumber } from '../../lib/calculators/common/math';
import type { FootingMode } from '../../lib/calculators/concrete/tools';
import type { LocaleCode } from '../../lib/i18n/config';

export interface ConcreteFootingSceneProps {
  mode: FootingMode;
  diameter: number;
  pierDepth: number;
  length: number;
  width: number;
  trenchDepth: number;
  units: number;
  totalVolume: number;
  unit?: 'imperial' | 'metric';
  labelLocale?: LocaleCode;
}

const MAX_PIERS = 12;
const MAX_TRENCHES = 5;

/**
 * Interactive Three.js 3D model for the Concrete Footing Calculator:
 * switches between a grid of Sonotube cylindrical piers (with cardboard
 * sleeves & anchor dowels) and continuous rectangular trench footings.
 */
export const ConcreteFootingScene: React.FC<ConcreteFootingSceneProps> = ({
  mode,
  diameter,
  pierDepth,
  length,
  width,
  trenchDepth,
  units,
  totalVolume,
  unit = 'imperial',
  labelLocale = 'en',
}) => {
  const isMetric = unit === 'metric';
  const safeUnits = Math.max(1, Math.round(Number.isFinite(units) ? units : 1));
  const volumeLabel = `${formatNumber(totalVolume, 2, labelLocale)} ${isMetric ? 'm³' : 'yd³'}`;

  // === SONOTUBE PIER VISUAL GEOMETRY ===
  const pierScene = useMemo(() => {
    const safeDia = Math.max(1, Number.isFinite(diameter) ? diameter : isMetric ? 25 : 10);
    const safeDepth = Math.max(0.1, Number.isFinite(pierDepth) ? pierDepth : isMetric ? 1.2 : 4);

    const refDia = isMetric ? 25 : 10;
    const refDepth = isMetric ? 1.2 : 4;

    const visualRadius = Math.max(0.22, Math.min(0.62, 0.34 * Math.pow(safeDia / refDia, 0.6)));
    const visualHeight = Math.max(0.85, Math.min(2.45, 1.55 * Math.pow(safeDepth / refDepth, 0.65)));

    const displayCount = Math.min(safeUnits, MAX_PIERS);
    const cols = displayCount <= 2 ? displayCount : displayCount <= 4 ? 2 : displayCount <= 9 ? 3 : 4;
    const rows = Math.ceil(displayCount / cols);
    const spacing = Math.max(visualRadius * 3.1, 1.35);

    const positions: [number, number][] = [];
    for (let i = 0; i < displayCount; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = (col - (cols - 1) / 2) * spacing;
      const z = (row - (rows - 1) / 2) * spacing;
      positions.push([x, z]);
    }

    const padWidth = Math.max(1.8, (cols - 1) * spacing + visualRadius * 2 + 1.0);
    const padDepth = Math.max(1.8, (rows - 1) * spacing + visualRadius * 2 + 1.0);

    // Front-right pier is anchored for clean dimension lines
    const measurePier = positions[positions.length - 1] ?? [0, 0];

    return {
      visualRadius,
      visualHeight,
      positions,
      padWidth,
      padDepth,
      measurePier,
      displayCount,
    };
  }, [diameter, pierDepth, safeUnits, isMetric]);

  // === TRENCH FOOTING VISUAL GEOMETRY ===
  const trenchScene = useMemo(() => {
    const safeL = Math.max(0.2, Number.isFinite(length) ? length : isMetric ? 6 : 20);
    const safeW = Math.max(1, Number.isFinite(width) ? width : isMetric ? 45 : 18);
    const safeD = Math.max(1, Number.isFinite(trenchDepth) ? trenchDepth : isMetric ? 30 : 12);

    const refL = isMetric ? 6 : 20;
    const refW = isMetric ? 45 : 18;
    const refD = isMetric ? 30 : 12;

    const visualLength = Math.max(1.8, Math.min(4.8, 3.6 * Math.pow(safeL / refL, 0.55)));
    const visualWidth = Math.max(0.36, Math.min(1.25, 0.62 * Math.pow(safeW / refW, 0.65)));
    const visualDepth = Math.max(0.26, Math.min(1.05, 0.48 * Math.pow(safeD / refD, 0.65)));

    const displayCount = Math.min(safeUnits, MAX_TRENCHES);
    const spacingZ = Math.max(visualWidth + 0.72, 1.35);
    const zOffsets: number[] = [];
    for (let i = 0; i < displayCount; i++) {
      zOffsets.push((i - (displayCount - 1) / 2) * spacingZ);
    }

    const frontZ = zOffsets[zOffsets.length - 1] ?? 0;

    return {
      visualLength,
      visualWidth,
      visualDepth,
      zOffsets,
      frontZ,
      displayCount,
    };
  }, [length, width, trenchDepth, safeUnits, isMetric]);

  if (mode === 'sonotube') {
    const {
      visualRadius,
      visualHeight,
      positions,
      padWidth,
      padDepth,
      measurePier,
      displayCount,
    } = pierScene;

    const sleeveHeight = visualHeight * 0.72;
    const diaText = `${formatNumber(diameter, 1, labelLocale)} ${isMetric ? 'cm' : 'in'}`;
    const depthText = `${formatNumber(pierDepth, 2, labelLocale)} ${isMetric ? 'm' : 'ft'}`;
    const summaryTitle = `${formatNumber(safeUnits, 0, labelLocale)} × Sonotube`;
    const summarySub =
      safeUnits > MAX_PIERS
        ? `Showing ${displayCount} of ${safeUnits} · ${volumeLabel}`
        : `Total: ${volumeLabel}`;

    const [mx, mz] = measurePier;

    return (
      <group>
        {/* Compacted Gravel Bearing Bed */}
        <mesh position={[0, -0.05, 0]} receiveShadow>
          <boxGeometry args={[padWidth, 0.1, padDepth]} />
          <meshStandardMaterial color="#4B5563" roughness={0.95} metalness={0.05} />
          <Edges color="#374151" threshold={20} />
        </mesh>

        {/* Cylindrical Sonotube Concrete Piers */}
        {positions.map(([px, pz], idx) => (
          <group key={`pier-${idx}`} position={[px, 0, pz]}>
            {/* Footing Bell / Base Collar */}
            <mesh position={[0, 0.04, 0]} receiveShadow castShadow>
              <cylinderGeometry args={[visualRadius * 1.18, visualRadius * 1.24, 0.08, 28]} />
              <meshStandardMaterial color="#6B7280" roughness={0.9} metalness={0.06} />
              <Edges color="#475569" threshold={24} />
            </mesh>

            {/* Kraft Cardboard Sonotube Form Sleeve */}
            <mesh position={[0, sleeveHeight / 2 + 0.04, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[visualRadius + 0.018, visualRadius + 0.018, sleeveHeight, 28]} />
              <meshStandardMaterial color="#C8A27A" roughness={0.9} metalness={0.02} />
              <Edges color="#8C6B4A" threshold={24} />
            </mesh>

            {/* Poured Concrete Pier Core */}
            <mesh position={[0, visualHeight / 2, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[visualRadius, visualRadius, visualHeight, 28]} />
              <meshStandardMaterial color="#9CA3AF" roughness={0.82} metalness={0.08} />
              <Edges color="#475569" threshold={24} />
            </mesh>

            {/* Center Rebar / Post Anchor Dowel */}
            <mesh position={[0, visualHeight + 0.06, 0]} castShadow>
              <cylinderGeometry args={[0.026, 0.026, 0.14, 12]} />
              <meshStandardMaterial color="#D97706" roughness={0.45} metalness={0.6} />
            </mesh>
          </group>
        ))}

        {/* Diameter Dimension Line across front pier top */}
        <DimensionLine
          start={[mx - visualRadius, visualHeight + 0.28, mz]}
          end={[mx + visualRadius, visualHeight + 0.28, mz]}
          label={diaText}
          subtext="Diameter"
          extensionFromStart={[mx - visualRadius, visualHeight, mz]}
          extensionFromEnd={[mx + visualRadius, visualHeight, mz]}
          labelOffset={[0, 0.28, 0]}
        />

        {/* Depth Dimension Line along side of front pier */}
        <DimensionLine
          start={[mx + visualRadius + 0.35, 0, mz]}
          end={[mx + visualRadius + 0.35, visualHeight, mz]}
          label={depthText}
          subtext="Depth"
          extensionFromStart={[mx + visualRadius, 0, mz]}
          extensionFromEnd={[mx + visualRadius, visualHeight, mz]}
          labelOffset={[0.42, 0, 0]}
        />

        {/* Summary Callout Badge */}
        <DimensionLabel
          position={[0, visualHeight + 0.95, -padDepth * 0.2]}
          text={summaryTitle}
          subtext={summarySub}
          color="#D97706"
        />
      </group>
    );
  }

  // === TRENCH / STRIP FOOTING MODE ===
  const { visualLength, visualWidth, visualDepth, zOffsets, frontZ, displayCount } = trenchScene;
  const halfL = visualLength / 2;
  const halfW = visualWidth / 2;

  const lengthText = `${formatNumber(length, 2, labelLocale)} ${isMetric ? 'm' : 'ft'}`;
  const widthText = `${formatNumber(width, 1, labelLocale)} ${isMetric ? 'cm' : 'in'}`;
  const trenchDepthText = `${formatNumber(trenchDepth, 1, labelLocale)} ${isMetric ? 'cm' : 'in'}`;
  const summaryTitle = `${formatNumber(safeUnits, 0, labelLocale)} × Trench Footing`;
  const summarySub =
    safeUnits > MAX_TRENCHES
      ? `Showing ${displayCount} of ${safeUnits} · ${volumeLabel}`
      : `Total: ${volumeLabel}`;

  const dowelCount = Math.max(3, Math.round(visualLength / 0.85));

  return (
    <group>
      {zOffsets.map((fz, idx) => (
        <group key={`trench-${idx}`} position={[0, 0, fz]}>
          {/* Compacted Gravel Trench Bedding */}
          <mesh position={[0, -0.05, 0]} receiveShadow>
            <boxGeometry args={[visualLength + 0.38, 0.1, visualWidth + 0.42]} />
            <meshStandardMaterial color="#4B5563" roughness={0.95} metalness={0.05} />
            <Edges color="#374151" threshold={20} />
          </mesh>

          {/* Timber Formwork Rails along long sides */}
          {[-1, 1].map((side) => (
            <mesh
              key={`form-${side}`}
              position={[0, visualDepth * 0.42, side * (halfW + 0.03)]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[visualLength + 0.08, visualDepth * 0.84, 0.045]} />
              <meshStandardMaterial color="#B98D5D" roughness={0.88} />
              <Edges color="#785632" threshold={20} />
            </mesh>
          ))}

          {/* Poured Concrete Trench Footing */}
          <mesh position={[0, visualDepth / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[visualLength, visualDepth, visualWidth]} />
            <meshStandardMaterial color="#9CA3AF" roughness={0.82} metalness={0.08} />
            <Edges color="#475569" threshold={15} />
          </mesh>

          {/* Vertical Rebar Starter Dowels along footing centerline */}
          {Array.from({ length: dowelCount }).map((_, dIdx) => {
            const dx =
              dowelCount === 1
                ? 0
                : -halfL + 0.32 + (dIdx / (dowelCount - 1)) * (visualLength - 0.64);
            return (
              <mesh key={`dowel-${dIdx}`} position={[dx, visualDepth + 0.07, 0]} castShadow>
                <cylinderGeometry args={[0.02, 0.02, 0.14, 10]} />
                <meshStandardMaterial color="#D97706" roughness={0.45} metalness={0.6} />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Length Dimension Line */}
      <DimensionLine
        start={[-halfL, visualDepth / 2, frontZ + halfW + 0.55]}
        end={[halfL, visualDepth / 2, frontZ + halfW + 0.55]}
        label={lengthText}
        subtext="Length"
        extensionFromStart={[-halfL, visualDepth / 2, frontZ + halfW]}
        extensionFromEnd={[halfL, visualDepth / 2, frontZ + halfW]}
        labelOffset={[0, 0.28, 0]}
      />

      {/* Width Dimension Line */}
      <DimensionLine
        start={[-halfL - 0.5, visualDepth / 2, frontZ - halfW]}
        end={[-halfL - 0.5, visualDepth / 2, frontZ + halfW]}
        label={widthText}
        subtext="Width"
        extensionFromStart={[-halfL, visualDepth / 2, frontZ - halfW]}
        extensionFromEnd={[-halfL, visualDepth / 2, frontZ + halfW]}
        labelOffset={[-0.3, 0.28, 0]}
      />

      {/* Trench Depth Dimension Line */}
      <DimensionLine
        start={[halfL + 0.32, 0, frontZ + halfW + 0.28]}
        end={[halfL + 0.32, visualDepth, frontZ + halfW + 0.28]}
        label={trenchDepthText}
        subtext="Depth"
        extensionFromStart={[halfL, 0, frontZ + halfW]}
        extensionFromEnd={[halfL, visualDepth, frontZ + halfW]}
        labelOffset={[0.38, 0, 0]}
      />

      {/* Summary Callout Badge */}
      <DimensionLabel
        position={[0, visualDepth + 0.85, zOffsets[0] ?? 0]}
        text={summaryTitle}
        subtext={summarySub}
        color="#D97706"
      />
    </group>
  );
};
