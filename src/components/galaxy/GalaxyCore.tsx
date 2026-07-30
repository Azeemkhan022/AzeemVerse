import { MeshDistortMaterial } from "@react-three/drei";

export default function GalaxyCore() {
  return (
    <mesh>
      <sphereGeometry args={[0.8,32,32]} />

      <MeshDistortMaterial
        color="#5f72ff"
        emissive="#00f5ff"
        emissiveIntensity={3}
        distort={0.45}
        speed={2}
      />
    </mesh>
  );
}