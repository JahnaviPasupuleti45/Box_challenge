import Panel from "./Panel";

function FoldingBox() {
  return (
    <>
      <Panel color="red" offset={[0, 0, 0]} />
      <Panel color="green" offset={[-2, 0, 0]} />
      <Panel color="blue" offset={[2, 0, 0]} />
      <Panel color="yellow" offset={[0, 2, 0]} />
      <Panel color="purple" offset={[0, -2, 0]} />
    </>
  );
}

export default FoldingBox;