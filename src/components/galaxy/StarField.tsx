import { Stars } from "@react-three/drei";
import { Float } from "@react-three/drei";

export default function StarField() {
  return (
    <>
      {/* Ultra Far Galaxy */}
      <Float
        speed={0.2}
        rotationIntensity={0.05}
        floatIntensity={0.15}
      >
        <Stars
          radius={1200}
          depth={800}
          count={25000}
          factor={7}
          saturation={0}
          fade
          speed={0.12}
        />
      </Float>

      {/* Mid Galaxy */}
      <Float
        speed={0.35}
        rotationIntensity={0.08}
        floatIntensity={0.2}
      >
        <Stars
          radius={700}
          depth={500}
          count={12000}
          factor={5}
          saturation={0}
          fade
          speed={0.25}
        />
      </Float>

      {/* Near Stars */}
      <Float
        speed={0.6}
        rotationIntensity={0.12}
        floatIntensity={0.25}
      >
        <Stars
          radius={300}
          depth={200}
          count={4000}
          factor={10}
          saturation={0}
          fade
          speed={0.45}
        />
      </Float>
    </>
  );
}