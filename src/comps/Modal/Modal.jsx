import React from "react";

const Modal = ({ renderModal, children, hideModal }) => {
  if (!renderModal) {
    return null;
  }

  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
  };

  const modalStyle = {};

  return (
    <div style={overlayStyle} onClick={hideModal}>
      <div
        style={modalStyle}
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
