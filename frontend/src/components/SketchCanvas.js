import React, { useRef } from "react";

export default function SketchCanvas({ setSketch }) {
  const canvasRef = useRef(null);

  const handleDraw = (e) => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = "black";
    ctx.fillRect(e.nativeEvent.offsetX, e.nativeEvent.offsetY, 2, 2);
    setSketch(canvasRef.current.toDataURL());
  };

  return (
    <canvas
      ref={canvasRef}
      width={400}
      height={400}
      style={{ border: "1px solid black" }}
      onMouseMove={(e) => e.buttons === 1 && handleDraw(e)}
    />
  );
}
