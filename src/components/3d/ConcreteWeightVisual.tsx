import React, { useMemo } from 'react';
import { Edges } from '@react-three/drei';
import { DimensionLine } from './DimensionLine';
import { DimensionLabel } from './DimensionLabel';
import { formatNumber } from '../../lib/calculators/common/math';
import type { ConcreteMixType } from '../../lib/calculators/concrete/tools';
import type { LocaleCode } from '../../lib/i18n/config';

export interface ConcreteWeightVisualProps {
  length: number;
  width: number;
  thickness: number;
  mix: ConcreteMixType;
  weightPrimary: number;
  weightSecondary: number;
  secondaryUnitLabel: string;
  density: number;
  unit?: 'imperial' | 'metric';
  labelLocale?: LocaleCode;
}

const MIX_APPEARANCE: Record<
  ConcreteMixType,
  { concrete: string; edge: string; accent: string; tag: string }
> = {
  normal: {
    concrete: '#9CA3AF',
    edge: '#475569',
    accent: '#D97706',
    tag: 'Normal Weight',
  },
  reinforced: {
    concrete: '#828B98',
    edge: '#334155',
    accent: '#EA580C',
    tag: 'Reinforced + Rebar',
  },
  lightweight: {
    concrete: '#CBD2D9',
    edge: '#64748B',
    accent: '#0D9488',
    tag: 'Lightweight Mix',
  },
};

/**
 * Interactive Three.js 3D model for the Concrete Weight Calculator:
 * displays the poured concrete slab resting on a steel load-cell weigh
 * platform, exposed rebar rods when "Reinforced" is selected, and a vertical
 * mass/tonnage indicator column on the right.
 */
export const ConcreteWeightVisual: React.FC<ConcreteWeightVisualProps> = ({
  length,
  width,
  thickness,
  mix,
  weightPrimary,
  weightSecondary,
  secondaryUnitLabel,
  density,
  unit = 'imperial',
  labelLocale = 'en',
}) => {
  const isMetric = unit === 'metric';

  const { visualLength, visualWidth, visualThickness } = useMemo(() => {
    const safeL = Math.max(0.5, Number.isFinite(length) ? length : 10);
    const safeW = Math.max(0.5, Number.isFinite(width) ? width : 10);
    const safeT = Math.max(0.25, Number.isFinite(thickness) ? thickness : 4);

    const maxFootprint = Math.max(safeL, safeW);
    const baseScale = Math.min(3.5 / maxFootprint, 0.36);

    const vL = Math.max(1.2, safeL * baseScale);
    const vW = Math.max(1.0, safeW * baseScale);

    const refThick = isMetric ? 10 : 4;
    const thickRatio = safeT / refThick;
    const vT = Math.max(0.14, Math.min(1.15, 0.36 * Math.pow(thickRatio, 0.72)));

    return { visualLength: vL, visualWidth: vW, visualThickness: vT };
  }, [length, width, thickness, isMetric]);

  const slabCenterX = -0.6;
  const platformY = 0.14; // Top of steel weigh deck
  const halfL = visualLength / 2;
  const halfW = visualWidth / 2;
  const halfT = visualThickness / 2;
  const slabCenterY = platformY + halfT;
  const slabTopY = platformY + visualThickness;

  const appearance = MIX_APPEARANCE[mix] ?? MIX_APPEARANCE.normal;

  // Mass gauge bar on the right scales smoothly with weight (tonnes / short tons)
  const gaugeMaxHeight = 2.4;
  const weightTonRatio = useMemo(() => {
    const safeSec = Math.max(0, Number.isFinite(weightSecondary) ? weightSecondary : 0);
    // Log-like smooth fill up to ~20 tons/tonnes so both patio slabs and driveways read well
    return Math.max(0.12, Math.min(1, Math.log10(1 + safeSec) / Math.log10(21)));
  }, [weightSecondary]);
  const gaugeFillHeight = gaugeMaxHeight * weightTonRatio;
  const gaugeX = slabCenterX + halfL + 1.45;

  // Rebar grid spacing when Reinforced concrete mix is chosen
  const rebarOffsets = useMemo(() => {
    const barsX: number[] = [];
    const barsZ: number[] = [];
    const countX = Math.max(3, Math.round(visualLength / 0.55));
    const countZ = Math.max(3, Math.round(visualWidth / 0.55));
    for (let i = 0; i < countX; i++) {
      barsX.push(-halfL + 0.14 + (i / Math.max(1, countX - 1)) * (visualLength - 0.28));
    }
    for (let j = 0; j < countZ; j++) {
      barsZ.push(-halfW + 0.14 + (j / Math.max(1, countZ - 1)) * (visualWidth - 0.28));
    }
    return { barsX, barsZ };
  }, [visualLength, visualWidth, halfL, halfW]);

  const lengthLabel = `${formatNumber(length, 2, labelLocale)} ${isMetric ? 'm' : 'ft'}`;
  const widthLabel = `${formatNumber(width, 2, labelLocale)} ${isMetric ? 'm' : 'ft'}`;
  const thicknessLabel = `${formatNumber(thickness, 2, labelLocale)} ${isMetric ? 'cm' : 'in'}`;

  const primaryWeightText = `${formatNumber(weightPrimary, 0, labelLocale)} ${isMetric ? 'kg' : 'lb'}`;
  const secondaryWeightText = `${formatNumber(weightSecondary, 2, labelLocale)} ${secondaryUnitLabel}`;
  const densityText = `${formatNumber(density, 0, labelLocale)} ${isMetric ? 'kg/m³' : 'lb/ft³'}`;

  const deckW = visualLength + 0.46;
  const deckD = visualWidth + 0.46;

  return (
    <group>
      {/* === LEFT/CENTER: STEEL LOAD-CELL WEIGH PLATFORM + CONCRETE BLOCK === */}
      <group position={[slabCenterX, 0, 0]}>
        {/* 4 Corner Amber Load-Cell Sensor Pads */}
        {[
          [-deckW * 0.42, -deckD * 0.42],
          [deckW * 0.42, -deckD * 0.42],
          [-deckW * 0.42, deckD * 0.42],
          [deckW * 0.42, deckD * 0.42],
        ].map(([cx, cz], idx) => (
          <mesh key={`cell-${idx}`} position={[cx, 0.035, cz]} receiveShadow castShadow>
            <cylinderGeometry args={[0.13, 0.15, 0.07, 16]} />
            <meshStandardMaterial color="#D97706" roughness={0.45} metalness={0.65} />
            <Edges color="#92400E" threshold={20} />
          </mesh>
        ))}

        {/* Steel Weighbridge Deck Plate */}
        <mesh position={[0, 0.105, 0]} receiveShadow castShadow>
          <boxGeometry args={[deckW, 0.07, deckD]} />
          <meshStandardMaterial color="#334155" roughness={0.55} metalness={0.45} />
          <Edges color="#1E293B" threshold={20} />
        </mesh>

        {/* Poured Concrete Mass */}
        <mesh position={[0, slabCenterY, 0]} castShadow receiveShadow>
          <boxGeometry args={[visualLength, visualThickness, visualWidth]} />
          <meshStandardMaterial
            color={appearance.concrete}
            roughness={mix === 'lightweight' ? 0.92 : 0.8}
            metalness={mix === 'reinforced' ? 0.14 : 0.06}
          />
          <Edges color={appearance.edge} threshold={15} />
        </mesh>

        {/* Internal / Exposed Rebar Mat & Edge Dowels for Reinforced Mix */}
        {mix === 'reinforced' && (
          <group>
            {rebarOffsets.barsZ.map((rz, idx) => (
              <mesh
                key={`rebar-x-${idx}`}
                position={[0, slabCenterY + halfT * 0.15, rz]}
                rotation={[0, 0, Math.PI / 2]}
                castShadow
              >
                <cylinderGeometry args={[0.02, 0.02, visualLength + 0.24, 10]} />
                <meshStandardMaterial color="#B45309" roughness={0.45} metalness={0.7} />
              </mesh>
            ))}
            {rebarOffsets.barsX.map((rx, idx) => (
              <mesh
                key={`rebar-z-${idx}`}
                position={[rx, slabCenterY + halfT * 0.3, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                castShadow
              >
                <cylinderGeometry args={[0.02, 0.02, visualWidth + 0.24, 10]} />
                <meshStandardMaterial color="#D97706" roughness={0.45} metalness={0.7} />
              </mesh>
            ))}
          </group>
        )}

        {/* Dimension Lines */}
        <DimensionLine
          start={[-halfL, slabCenterY, halfW + 0.52]}
          end={[halfL, slabCenterY, halfW + 0.52]}
          label={lengthLabel}
          subtext="Length"
          extensionFromStart={[-halfL, slabCenterY, halfW]}
          extensionFromEnd={[halfL, slabCenterY, halfW]}
          labelOffset={[0, 0.28, 0]}
        />
        <DimensionLine
          start={[-halfL - 0.52, slabCenterY, -halfW]}
          end={[-halfL - 0.52, slabCenterY, halfW]}
          label={widthLabel}
          subtext="Width"
          extensionFromStart={[-halfL, slabCenterY, -halfW]}
          extensionFromEnd={[-halfL, slabCenterY, halfW]}
          labelOffset={[-0.25, 0.28, 0]}
        />
        <DimensionLine
          start={[halfL + 0.3, platformY, halfW + 0.3]}
          end={[halfL + 0.3, slabTopY, halfW + 0.3]}
          label={thicknessLabel}
          subtext="Thickness"
          extensionFromStart={[halfL, platformY, halfW]}
          extensionFromEnd={[halfL, slabTopY, halfW]}
          labelOffset={[0.36, 0, 0]}
        />

        {/* Floating Weight & Mix Callout */}
        <DimensionLabel
          position={[0, slabTopY + 0.72, 0]}
          text={primaryWeightText}
          subtext={`${appearance.tag} · ${densityText}`}
          color={appearance.accent}
        />
      </group>

      {/* === RIGHT: VERTICAL TONNAGE / MASS INDICATOR COLUMN === */}
      <group position={[gaugeX, 0, 0]}>
        {/* Pedestal Base */}
        <mesh position={[0, 0.05, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.64, 0.1, 0.64]} />
          <meshStandardMaterial color="#334155" roughness={0.65} metalness={0.35} />
          <Edges color="#1E293B" threshold={20} />
        </mesh>

        {/* Translucent Reference Frame Column */}
        <mesh position={[0, 0.1 + gaugeMaxHeight / 2, 0]}>
          <boxGeometry args={[0.36, gaugeMaxHeight, 0.36]} />
          <meshStandardMaterial color="#94A3B8" transparent opacity={0.18} roughness={0.4} />
          <Edges color="#64748B" threshold={20} />
        </mesh>

        {/* Solid Mass Fill Column */}
        <mesh position={[0, 0.1 + gaugeFillHeight / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.3, gaugeFillHeight, 0.3]} />
          <meshStandardMaterial color={appearance.accent} roughness={0.5} metalness={0.2} />
          <Edges color="#78350F" threshold={20} />
        </mesh>

        <DimensionLabel
          position={[0, 0.1 + gaugeMaxHeight + 0.45, 0]}
          text={secondaryWeightText}
          subtext="Total Mass"
          color={appearance.accent}
        />
      </group>
    </group>
  );
};
