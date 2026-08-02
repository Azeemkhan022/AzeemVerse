import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

type Meteor = {
  speed: number;
};

export default function MeteorShower() {
  const group = useRef<THREE.Group>(null!);
  const meteors = useRef<Meteor[]>([]);

  useEffect(() => {
    if (!group.current) return;

    meteors.current = [];

    group.current.children.forEach((meteor) => {
      meteor.position.set(
        (Math.random() - 0.5) * 250,
        (Math.random() - 0.5) * 120,
        -Math.random() * 250
      );

      meteor.rotation.z = Math.PI / 4;

      meteors.current.push({
        speed: 0.3 + Math.random() * 0.5,
      });
    });
  }, []);

  useFrame(() => {
    if (!group.current) return;

    group.current.children.forEach((meteor, i) => {
      const speed = meteors.current[i].speed;

      meteor.position.x -= speed;
      meteor.position.y -= speed * 0.45;

      if (
        meteor.position.x < -130 ||
        meteor.position.y < -80
      ) {
        meteor.position.set(
          130,
          (Math.random() - 0.5) * 120,
          -Math.random() * 250
        );

        meteors.current[i].speed =
          0.3 + Math.random() * 0.5;
      }
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: 40 }).map((_, i) => (
        <mesh key={i}>
          <capsuleGeometry
            args={[0.03, 1.5, 4, 8]}
          />

          <meshBasicMaterial
            color="#ffffff"
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}