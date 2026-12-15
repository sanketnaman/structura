import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

interface ConstructionCanvasProps {
  children: React.ReactNode;
  cameraPosition: [number, number, number];
  showGrid: boolean;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}

export const ConstructionCanvas: React.FC<ConstructionCanvasProps> = ({
  children,
  cameraPosition,
  showGrid,
  controlsRef,
}) => {
  return (
    <Canvas
      shadows
      camera={{ position: cameraPosition, fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        {/* Subtle Architectural Studio Lighting */}
        <ambientLight intensity={0.7} />
        <directionalLight
          position={[8, 12, 6]}
          intensity={1.2}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-near={1}
          shadow-camera-far={30}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
        />
        <directionalLight position={[-6, 6, -6]} intensity={0.4} color="#94A3B8" />

        {/* Construction Drafting Grid Floor */}
        {showGrid && (
          <Grid
            position={[0, -0.07, 0]}
            args={[24, 24]}
            cellSize={0.5}
            cellThickness={0.6}
            cellColor="#94A3B8"
            sectionSize={2.5}
            sectionThickness={1.2}
            sectionColor="#64748B"
            fadeDistance={20}
            fadeStrength={1.5}
          />
        )}

        {/* Child Construction Mesh Primitives */}
        {children}

        {/* Camera Orbit Controls */}
        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.06}
          maxPolarAngle={Math.PI / 2.05} // Prevent camera going below ground
          minDistance={3.5}
          maxDistance={22}
          target={[0, 0.4, 0]}
        />
      </Suspense>
    </Canvas>
  );
};
