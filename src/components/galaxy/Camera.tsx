import { PerspectiveCamera } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function Camera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null!);

  useFrame(({ mouse }) => {
    if (!cameraRef.current) return;

    const targetX = mouse.x * 2;
    const targetY = mouse.y * 1.2;

    cameraRef.current.position.x = THREE.MathUtils.lerp(
      cameraRef.current.position.x,
      targetX,
      0.05
    );

    cameraRef.current.position.y = THREE.MathUtils.lerp(
      cameraRef.current.position.y,
      targetY,
      0.05
    );

    cameraRef.current.lookAt(0, 0, 0);
  });

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={[0, 0, 25]}
      fov={50}
    />
  );
}