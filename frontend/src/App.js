import React, { useState } from "react";
import SketchCanvas from "./components/SketchCanvas";
import ThreeDViewer from "./components/ThreeDViewer";
import { createProject } from "./api";

function App() {
  const [sketch, setSketch] = useState("");

  const handleSave = async () => {
    await createProject("My First Design", sketch);
    alert("Project saved!");
  };

  return (
    <div className="p-4">
      <h1>Architectural Design Assistant</h1>
      <SketchCanvas setSketch={setSketch} />
      <ThreeDViewer sketch={sketch} />
      <button onClick={handleSave}>Save Project</button>
    </div>
  );
}
export default App;
