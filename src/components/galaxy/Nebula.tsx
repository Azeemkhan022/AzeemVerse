import { Sphere } from "@react-three/drei";

export default function Nebula() {
  return (
    <>
      {/* Purple Nebula */}
      <Sphere args={[18, 64, 64]} position={[-8, 4, -25]}>
        <meshBasicMaterial
          color="#6d28d9"
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </Sphere>

      {/* Blue Nebula */}
      <Sphere args={[14, 64, 64]} position={[10, -3, -22]}>
        <meshBasicMaterial
          color="#2563eb"
          transparent
          opacity={0.04}
          depthWrite={false}
        />
      </Sphere>

      {/* Pink Nebula */}
      <Sphere args={[10, 64, 64]} position={[0, 8, -20]}>
        <meshBasicMaterial
          color="#ec4899"
          transparent
          opacity={0.03}
          depthWrite={false}
        />
      </Sphere>
    </>
  );
}