import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function MeteorShower() {
  const meteor = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    meteor.current.position.x = Math.sin(clock.elapsedTime) * 8;
    meteor.current.position.y = Math.cos(clock.elapsedTime) * 5;
  });

  return (
    <mesh ref={meteor}>
      <sphereGeometry args={[0.12, 16, 16]} />

      <meshBasicMaterial color="white" />
    </mesh>
  );
}