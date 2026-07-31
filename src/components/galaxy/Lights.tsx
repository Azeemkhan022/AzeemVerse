export default function Lights() {
  return (
    <>
      {/* Ambient light */}
      <ambientLight intensity={0.2} />

      {/* Galaxy core light */}
      <pointLight
        position={[0, 0, 0]}
        intensity={15}
        color="#7c3aed"
      />

      {/* Blue accent */}
      <pointLight
        position={[10, 5, 5]}
        intensity={5}
        color="#3b82f6"
      />

      {/* Cyan accent */}
      <pointLight
        position={[-10, -5, 5]}
        intensity={3}
        color="#06b6d4"
      />

      {/* White fill */}
      <pointLight
        position={[0, 15, 20]}
        intensity={2}
        color="white"
      />
    </>
  );
}