import { memo } from "react";
import { Environment, Lightformer } from "@react-three/drei";

export default memo(function Lightroom4() {
  return (
    <>
      <Environment resolution={256} frames={1} background={false}>
        {/* Broad key for the face of the board and a narrow rim for metal edges. */}
        <Lightformer
          position={[-3, 5, 3]}
          scale={[7, 4]}
          color="#fff4e6"
          intensity={3}
        />
        <Lightformer
          position={[2, 3, -5]}
          scale={[8, 1.4]}
          color="#ecf4ff"
          intensity={4}
        />
        {/* A dimmer reflection on the right gives dark housings some shape. */}
        <Lightformer position={[5, 1.5, 2]} scale={[3, 4]} intensity={1.2} />
      </Environment>
      <hemisphereLight
        skyColor="#f3f6ff"
        groundColor="#343942"
        intensity={0.3}
      />
    </>
  );
});
