import React from "react";
import Select from "react-select";

const exoplanets = [
  { value: "kepler-16b", label: "Kepler-16b" },
  { value: "hd-189733b", label: "HD 189733b" },
  { value: "trappist-1e", label: "TRAPPIST-1e" },
  // Add more exoplanets as needed
];

export default function ExoplanetSelector({ onSelect }) {
  return (
    <div className="exoplanet-selector">
      <h2>Select an Exoplanet</h2>
      <Select
        options={exoplanets}
        onChange={(selectedOption) => onSelect(selectedOption.value)}
      />
    </div>
  );
}
