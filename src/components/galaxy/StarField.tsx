import { Stars } from "@react-three/drei";

export default function StarField() {
  return (
    <Stars
      radius={300}
      depth={80}
      count={12000}
      factor={7}
      fade
      speed={1}
    />
  );
}