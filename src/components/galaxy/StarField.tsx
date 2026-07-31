import { Stars } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function StarField() {
  const starsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!starsRef.current) return;

    const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    starsRef.current.scale.set(scale, scale, scale);
  });

  return (
    <group ref={starsRef}>
      {/* Far Stars */}
      <Stars
        radius={300}
        depth={120}
        count={6000}
        factor={3}
        saturation={0}
        fade
        speed={0.15}
      />

      {/* Mid Stars */}
      <Stars
        radius={180}
        depth={70}
        count={2500}
        factor={5}
        saturation={0}
        fade
        speed={0.35}
      />

      {/* Near Stars */}
      <Stars
        radius={80}
        depth={30}
        count={700}
        factor={8}
        saturation={0}
        fade
        speed={0.6}
      />
    </group>
  );
}