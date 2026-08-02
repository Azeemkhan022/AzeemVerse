import { PerspectiveCamera } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function Camera() {
  const camera = useRef<THREE.PerspectiveCamera>(null!);

  useFrame(({ mouse }) => {
    if (!camera.current) return;

    const targetX = mouse.x * 3;
    const targetY = mouse.y * 1.8;

    camera.current.position.x = THREE.MathUtils.lerp(
      camera.current.position.x,
      targetX,
      0.03
    );

    camera.current.position.y = THREE.MathUtils.lerp(
      camera.current.position.y,
      targetY,
      0.03
    );

    camera.current.position.z = THREE.MathUtils.lerp(
      camera.current.position.z,
      35,
      0.05
    );

    camera.current.lookAt(0, 0, 0);
  });

  return (
    <PerspectiveCamera
      ref={camera}
      makeDefault
      position={[0, 0, 35]}
      fov={60}
      near={0.1}
      far={2000}
    />
  );
}