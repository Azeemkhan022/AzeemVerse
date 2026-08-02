import { Sphere } from "@react-three/drei";
import { useTheme } from "../../context/ThemeContext";

export default function Nebula() {
  const { theme } = useTheme();

  return (
    <>
      {/* Purple Nebula */}
      <Sphere args={[120, 64, 64]} position={[-40, 25, -180]}>
        <meshBasicMaterial
          color={theme === "dark" ? "#7c3aed" : "#8b5cf6"}
          transparent
          opacity={theme === "dark" ? 0.09 : 0.05}
          depthWrite={false}
        />
      </Sphere>

      {/* Blue Nebula */}
      <Sphere args={[100, 64, 64]} position={[55, -20, -170]}>
        <meshBasicMaterial
          color={theme === "dark" ? "#2563eb" : "#60a5fa"}
          transparent
          opacity={theme === "dark" ? 0.08 : 0.05}
          depthWrite={false}
        />
      </Sphere>

      {/* Pink Nebula */}
      <Sphere args={[85, 64, 64]} position={[0, 45, -160]}>
        <meshBasicMaterial
          color={theme === "dark" ? "#ec4899" : "#f472b6"}
          transparent
          opacity={theme === "dark" ? 0.06 : 0.04}
          depthWrite={false}
        />
      </Sphere>

      {/* Cyan Nebula */}
      <Sphere args={[90, 64, 64]} position={[-70, -35, -150]}>
        <meshBasicMaterial
          color={theme === "dark" ? "#06b6d4" : "#22d3ee"}
          transparent
          opacity={theme === "dark" ? 0.05 : 0.03}
          depthWrite={false}
        />
      </Sphere>

      {/* Violet Nebula */}
      <Sphere args={[110, 64, 64]} position={[80, 35, -220]}>
        <meshBasicMaterial
          color="#9333ea"
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </Sphere>
    </>
  );
}