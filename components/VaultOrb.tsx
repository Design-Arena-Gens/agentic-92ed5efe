"use client";

import { Canvas } from '@react-three/fiber';
import { Environment, MeshTransmissionMaterial } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function RotatingOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  return (
    <mesh ref={meshRef} rotation={[0.3, 0.2, 0]}>
      <icosahedronGeometry args={[1.2, 1]} />
      <MeshTransmissionMaterial
        samples={8}
        thickness={0.8}
        roughness={0.25}
        transmission={1}
        ior={1.2}
        chromaticAberration={0.02}
        anisotropicBlur={0.15}
        distortionScale={0.2}
        temporalDistortion={0.05}
        attenuationColor="#7dd3fc"
        attenuationDistance={3}
      />
    </mesh>
  );
}

export function VaultOrb() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative h-[420px] w-full"
      aria-hidden
    >
      <Canvas camera={{ position: [0, 0, 3.6], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.25} />
          <directionalLight intensity={0.8} position={[2, 2, 2]} />
          <RotatingOrb />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(400px_200px_at_50%_20%,rgba(125,211,252,0.25),rgba(0,0,0,0))]" />
    </motion.div>
  );
}
