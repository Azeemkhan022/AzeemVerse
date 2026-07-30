import { Canvas } from "@react-three/fiber";

import Camera from "../components/galaxy/Camera";
import Controls from "../components/galaxy/Controls";
import Effects from "../components/galaxy/Effects";
import GalaxyCore from "../components/galaxy/GalaxyCore";
import Lights from "../components/galaxy/Lights";
import MeteorShower from "../components/galaxy/MeteorShower";
import Nebula from "../components/galaxy/Nebula";
import StarField from "../components/galaxy/StarField";

export default function UniverseScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 18], fov: 60 }}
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