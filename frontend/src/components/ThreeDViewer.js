import React from "react";

export default function ThreeDViewer({ sketch }) {
  return (
    <div>
      <h2>3D Preview (placeholder)</h2>
      {sketch && <img src={sketch} alt="sketch" width="200" />}
    </div>
  );
}
