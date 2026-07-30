import { Canvas } from "@react-three/fiber";

import Camera from "../components/galaxy/Camera";
import Lights from "../components/galaxy/Lights";
import Controls from "../components/galaxy/Controls";
import StarField from "../components/galaxy/StarField";
import Effects from "../components/galaxy/Effects";
import Nebula from "../components/galaxy/Nebula";
import MeteorShower from "../components/galaxy/MeteorShower";
import GalaxyCore from "../components/galaxy/GalaxyCore";

export default function UniverseScene() {
  return (
    <Canvas
      shadows
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#050816"]} />

      <Camera />

      <Lights />

      <StarField />

      <Nebula />

      <GalaxyCore />

      <MeteorShower />

      <Effects />

      <Controls />
    </Canvas>
  );
}