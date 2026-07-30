import { EffectComposer, Bloom } from "@react-three/postprocessing";

export default function Effects() {
  return (
    <EffectComposer>
      <Bloom
        intensity={1.2}
        luminanceThreshold={0}
        luminanceSmoothing={0.8}
      />
    </EffectComposer>
  );
}