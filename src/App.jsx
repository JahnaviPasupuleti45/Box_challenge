import { Canvas } from "@react-three/fiber";
import { useState } from "react";

import Scene from "./components/Scene";
import UploadPanel from "./components/UploadPanel";
import FoldSlider from "./components/FoldSlider";

import { loadImage } from "./utils/imageProcessor";

function App() {

  const [fold, setFold] = useState(0);
  const [playing, setPlaying] = useState(false);

  const [image, setImage] = useState(null);

  const [fileName, setFileName] = useState("");

  async function handleFile(event) {

    const file = event.target.files[0];

    if (!file) return;

    setFileName(file.name);

    const img = await loadImage(file);

    setImage(img);

  }

  return (
    <>
      <UploadPanel
        onFileChange={handleFile}
        fileName={fileName}
      />

      <FoldSlider
        value={fold}
        onChange={setFold}
      />

      <div
        style={{
          display: "flex",
          height: "700px",
        }}
      >

        <div
          style={{
            flex: 1,
            background: "#222",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >

          {image ? (

            <img
              src={image.src}
              style={{
                width: "90%",
              }}
            />

          ) : (

            <h2 style={{ color: "white" }}>
              Upload a PNG
            </h2>

          )}

        </div>

        <div
          style={{
            flex: 1,
          }}
        >

          <Canvas
  camera={{
    position: [5, 4, 7],
    fov: 50,
  }}
>
            <Scene
              fold={fold}
              image={image}
            />

          </Canvas>

        </div>

      </div>
    </>
  );
}

export default App;