export default function Nebula() {
  return (
    <mesh>
      <sphereGeometry args={[6, 32, 32]} />

      <meshBasicMaterial
        color="#3b82f6"
        transparent
        opacity={0.08}
      />
    </mesh>
  );
}