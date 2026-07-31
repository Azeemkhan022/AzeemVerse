import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

import Camera from "../components/galaxy/Camera";
import Controls from "../components/galaxy/Controls";
import Effects from "../components/galaxy/Effects";
import GalaxyCore from "../components/galaxy/GalaxyCore";
import Lights from "../components/galaxy/Lights";
import MeteorShower from "../components/galaxy/MeteorShower";
import Nebula from "../components/galaxy/Nebula";
import StarField from "../components/galaxy/StarField";

import { useTheme } from "../context/ThemeContext";

function Universe() {
  const group = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.01;
    }
  });

  return (
    <group ref={group}>
      <StarField />
      <Nebula />
      <GalaxyCore />
      <MeteorShower />
    </group>
  );
}

export default function UniverseScene() {
  const { theme } = useTheme();

  return (
    <div className="universe">
      <Canvas
        camera={{
          position: [0, 0, 25],
          fov: 50,
        }}
        gl={{
          antialias: true,
        }}
      >
        <color
          attach="background"
          args={[
            theme === "dark"
              ? "#050816"
              : "#eef4ff",
          ]}
        />

        <Camera />

        <Lights />

        <Universe />

        <Effects />

        <Controls />
      </Canvas>
    </div>
  );
}