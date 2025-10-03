import React, { useState } from "react";

export default function VersionControl({ versions, setCurrentVersion }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (v) => {
    setSelected(v);
    setCurrentVersion(v);
  };

  return (
    <div className="p-4 border rounded">
      <h2>Version Control</h2>
      {versions.length === 0 ? (
        <p>No versions yet.</p>
      ) : (
        <ul>
          {versions.map((v, i) => (
            <li key={i}>
              <button onClick={() => handleSelect(v)}>
                Version {i + 1}
              </button>
            </li>
          ))}
        </ul>
      )}
      {selected && <p>Selected: Version {versions.indexOf(selected) + 1}</p>}
    </div>
  );
}
