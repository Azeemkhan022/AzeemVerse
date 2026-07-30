import { OrbitControls } from "@react-three/drei";

export default function Controls() {
  return (
    <OrbitControls
      enableZoom={false}
      enablePan={false}
      autoRotate
      autoRotateSpeed={0.15}
    />
  );
}