import { useState } from "react";

export default function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Select an option");

  const options = ["React", "Vue", "Angular"];

  function handleSelect(option) {
    setSelected(option);
    setIsOpen(false);
  }

  return (
    <div style={{ width: "200px", position: "relative" }}>
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          padding: "10px",
          cursor: "pointer",
        }}
      >
        {selected}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            border: "1px solid #ccc",
            position: "absolute",
            width: "100%",
            background: "white",
          }}
        >
          {options.map((option) => (
            <li
              key={option}
              onClick={() => handleSelect(option)}
              style={{
                padding: "10px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
