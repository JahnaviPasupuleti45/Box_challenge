import { OrbitControls } from "@react-three/drei";
import FoldingBox from "./FoldingBox";

function Scene({ fold }) {
  return (
    <>
      {/* Background */}
      <color attach="background" args={["#202020"]} />

      {/* Lights */}
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[6, 6, 6]}
        intensity={2}
      />

      <directionalLight
        position={[-6, 6, -6]}
        intensity={1}
      />

      {/* Camera Controls */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
      />

      {/* Folding Box */}
      <FoldingBox fold={fold} />
    </>
  );
}

export default Scene;