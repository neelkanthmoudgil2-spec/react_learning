import React, { useState } from "react";
import "./style.scss";

const ImageRender = () => {
  const [image, setImage] = useState(null);
  const submitHandler = (event) => {
    event.preventDefault();
  };

  const handleChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      const url = URL.createObjectURL(file);

      console.log(`url = ${url}`);

      setImage(url);
    }
  };

  return (
    <div>
      <form
        onSubmit={(event) => {
          submitHandler(event);
        }}
      >
        <div className="uploadDiv">
          <label>Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(event) => {
              handleChange(event);
            }}
          />
        </div>
      </form>

      {image ? <img src={image} alt="image" /> : null}
    </div>
  );
};

export default ImageRender;
