import {
  Bloom,
  EffectComposer,
  Vignette,
} from "@react-three/postprocessing";

export default function Effects() {
  return (
    <EffectComposer multisampling={4}>
      <Bloom
        intensity={0.8}
        luminanceThreshold={0.15}
        luminanceSmoothing={0.95}
        mipmapBlur
      />

      <Vignette
        eskil={false}
        offset={0.15}
        darkness={0.65}
      />
    </EffectComposer>
  );
}