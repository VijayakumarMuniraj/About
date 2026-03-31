'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, OrbitControls, Sphere, Stars, Trail } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function CoreOrb() {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.14;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
    if (ring.current) {
      ring.current.rotation.z = state.clock.elapsedTime * 0.35;
    }
  });

  const points = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * Math.PI * 2;
      return [Math.cos(angle) * 2.1, Math.sin(angle) * 2.1, 0] as [number, number, number];
    });
  }, []);

  return (
    <group ref={group}>
      <Sphere args={[1, 64, 64]}>
        <meshStandardMaterial color="#00d9ff" emissive="#00a8ff" emissiveIntensity={0.35} wireframe />
      </Sphere>

      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.03, 16, 200]} />
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.65} />
      </mesh>

      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.5}>
        <Sphere args={[0.35, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#9be8ff" emissive="#00f0ff" emissiveIntensity={1.1} />
        </Sphere>
      </Float>

      {points.map((p, idx) => (
        <Trail key={idx} width={0.12} length={3} color="#00f0ff" attenuation={(t) => t * t}>
          <mesh position={p}>
            <sphereGeometry args={[0.03, 16, 16]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
        </Trail>
      ))}

      <Line points={[[0, 0, 0], [0, 2.2, 0]]} color="#00a8ff" lineWidth={1} />
      <Line points={[[0, 0, 0], [2.2, 0, 0]]} color="#00a8ff" lineWidth={1} />
      <Line points={[[0, 0, 0], [0, 0, 2.2]]} color="#00a8ff" lineWidth={1} />
    </group>
  );
}

export default function ThreatScene() {
  return (
    <div className="h-[420px] w-full rounded-3xl border border-cyan-400/20 bg-slate-900/40 shadow-glow md:h-[520px]">
      <Canvas camera={{ position: [0, 0, 4.8], fov: 50 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 3, 5]} intensity={1.4} color="#00f0ff" />
        <pointLight position={[-4, -2, -3]} intensity={0.8} color="#00a8ff" />
        <fog attach="fog" args={['#020617', 5, 13]} />
        <Stars radius={50} depth={25} count={1000} factor={2.5} fade speed={0.5} />
        <CoreOrb />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
      </Canvas>
    </div>
  );
}
