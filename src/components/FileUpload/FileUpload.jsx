import React, { useState } from "react";

function FileUpload() {
  const [fileUrl, setFileUrl] = useState(null);
  const [fileName, setFileName] = useState("");

  const changeHandler = (event) => {
    const fileObject = event.target.files[0];

    if (fileObject) {
      const fileU = URL.createObjectURL(fileObject);
      console.log(fileU);

      setFileUrl(fileU);
      setFileName(fileObject.name);
    }
  };

  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <input
          type="file"
          placeholder="Upload files"
          onChange={(event) => {
            changeHandler(event);
          }}
        />
      </form>

      <div>
        {fileUrl ? (
          <a
            href={fileUrl}
            // download={fileName}
            target="_blank"
            rel="noreferrer"
          >
            {fileName}
          </a>
        ) : null}
      </div>
    </>
  );
}

export default FileUpload;
