import { MeshDistortMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function GalaxyCore() {
  const coreRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (!coreRef.current) return;

    coreRef.current.rotation.y += delta * 0.25;
    coreRef.current.rotation.x += delta * 0.08;

    const scale = 1 + Math.sin(Date.now() * 0.0015) * 0.05;
    coreRef.current.scale.set(scale, scale, scale);
  });

  return (
    <mesh ref={coreRef}>
      <icosahedronGeometry args={[1, 8]} />

      <MeshDistortMaterial
        color="#7c3aed"
        emissive="#3b82f6"
        emissiveIntensity={1.5}
        distort={0.25}
        speed={1.2}
        roughness={0}
      />
    </mesh>
  );
}