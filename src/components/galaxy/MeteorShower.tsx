import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

type MeteorData = {
  speed: number;
};

export default function MeteorShower() {
  const group = useRef<THREE.Group>(null!);
  const meteorData = useRef<MeteorData[]>([]);

  useEffect(() => {
    if (!group.current) return;

    meteorData.current = [];

    group.current.children.forEach((meteor) => {
      meteor.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 40,
        -Math.random() * 50
      );

      meteorData.current.push({
        speed: 0.05 + Math.random() * 0.08,
      });
    });
  }, []);

  useFrame(() => {
    if (!group.current) return;

    group.current.children.forEach((meteor, index) => {
      const speed = meteorData.current[index]?.speed ?? 0.05;

      meteor.position.x -= speed;
      meteor.position.y -= speed * 0.3;

      if (meteor.position.x < -40) {
        meteor.position.x = 40;
        meteor.position.y = (Math.random() - 0.5) * 40;
      }
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: 25 }).map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="white" />
        </mesh>
      ))}
    </group>
  );
}