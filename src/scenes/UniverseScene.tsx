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
    <div className="universe">
      <Canvas
        dpr={[1, 2]}
        camera={{
          position: [0, 0, 35],
          fov: 60,
          near: 0.1,
          far: 2000,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Camera />

        <Lights />

        <StarField />

        <Nebula />

        <GalaxyCore />

        <MeteorShower />

        <Effects />

        <Controls />
      </Canvas>
    </div>
  );
}