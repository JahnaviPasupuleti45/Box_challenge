function Panel({
  width = 2,
  height = 2,
  color = "orange",
  offset = [0, 0, 0],
}) {
  return (
    <mesh position={offset}>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial color={color} side={2} />
    </mesh>
  );
}

export default Panel;