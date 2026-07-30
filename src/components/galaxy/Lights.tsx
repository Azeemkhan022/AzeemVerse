export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} />

      <directionalLight
        position={[8, 8, 5]}
        intensity={2}
        color="#ffffff"
      />

      <pointLight
        position={[-10, 5, -5]}
        intensity={15}
        color="#00E5FF"
      />

      <pointLight
        position={[10, -5, 5]}
        intensity={8}
        color="#7C3AED"
      />
    </>
  );
}