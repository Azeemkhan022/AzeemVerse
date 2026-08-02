import { useTheme } from "../../context/ThemeContext";

export default function Lights() {
  const { theme } = useTheme();

  return (
    <>
      {/* Ambient */}
      <ambientLight
        intensity={theme === "dark" ? 0.22 : 0.35}
      />

      {/* Main Galaxy Light */}
      <pointLight
        position={[0, 0, 0]}
        intensity={theme === "dark" ? 18 : 12}
        color="#7c3aed"
      />

      {/* Blue Glow */}
      <pointLight
        position={[15, 8, 10]}
        intensity={theme === "dark" ? 6 : 4}
        color="#3b82f6"
      />

      {/* Cyan Glow */}
      <pointLight
        position={[-15, -8, 10]}
        intensity={theme === "dark" ? 5 : 3}
        color="#06b6d4"
      />

      {/* Pink Accent */}
      <pointLight
        position={[0, 20, -15]}
        intensity={theme === "dark" ? 4 : 2}
        color="#ec4899"
      />

      {/* White Fill */}
      <pointLight
        position={[0, 25, 30]}
        intensity={theme === "dark" ? 2.5 : 1.5}
        color="white"
      />
    </>
  );
}