import React, { useState } from "react";
import "./style.css";

const Dropdown = () => {
  const options = ["5", "10", "15", "20"];
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("5");
  const handleDropdownSelect = (event, item) => {
    setSelected(item);
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="container">
      <button
        onClick={() => {
          setIsOpen((prev) => !prev);
        }}
      >
        {`Show ${selected}`}
      </button>

      {isOpen ? (
        <ul className="list">
          {options?.map((item) => {
            if (item === selected) {
              return null;
            }
            return (
              <li
                onClick={(event) => {
                  handleDropdownSelect(event, item);
                }}
              >
                {`${item}`}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
};

export default Dropdown;
