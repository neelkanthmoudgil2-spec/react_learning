import React from "react";
import "./modal.css";

function Modal({ show, handleClose, children }) {
  if (!show) {
    return null;
  }

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("modal")) {
      handleClose();
    }
  };

  return (
    <div className="modal" onClick={handleOverlayClick}>
      <section className="modal-main" onClick={(e) => e.stopPropagation()}>
        {children}

        <button type="button" onClick={handleClose}>
          Close
        </button>
      </section>
    </div>
  );
}

export default Modal;
