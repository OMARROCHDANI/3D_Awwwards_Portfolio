import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { Planet } from "./Planet";

// Mounts only after everything in its Suspense boundary has loaded.
const Ready = ({ onReady }) => {
  useEffect(() => {
    const frame = requestAnimationFrame(() => onReady());
    return () => cancelAnimationFrame(frame);
  }, [onReady]);
  return null;
};

// Loaded lazily from the Hero so three.js stays out of the first download.
const PlanetScene = ({ isMobile, onReady }) => {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, -10], fov: 17.5, near: 1, far: 20 }}
    >
      <ambientLight intensity={0.5} />
      <Suspense fallback={null}>
        <Float speed={0.5}>
          <Planet scale={isMobile ? 0.7 : 1} />
        </Float>
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 4, 1]}>
            <Lightformer
              form={"circle"}
              intensity={2}
              position={[0, 5, -9]}
              scale={10}
            />
            <Lightformer
              form={"circle"}
              intensity={2}
              position={[0, 3, 1]}
              scale={10}
            />
            <Lightformer
              form={"circle"}
              intensity={2}
              position={[-5, -1, -1]}
              scale={10}
            />
            <Lightformer
              form={"circle"}
              intensity={2}
              position={[10, 1, 0]}
              scale={16}
            />
          </group>
        </Environment>
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
};

export default PlanetScene;
