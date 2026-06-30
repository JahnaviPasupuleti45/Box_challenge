import Panel from "./Panel";

function Box() {
  return (
    <>
      {/* Front */}
      <Panel position={[0, 0, 0]} />

      {/* Left */}
      <Panel position={[-2, 0, 0]} />

      {/* Right */}
      <Panel position={[2, 0, 0]} />

      {/* Top */}
      <Panel position={[0, 2, 0]} />

      {/* Bottom */}
      <Panel position={[0, -2, 0]} />
    </>
  );
}

export default Box;