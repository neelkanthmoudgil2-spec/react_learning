import React, { useState } from "react";
import Modal from "./Modal";

function Dashboard() {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <main>
      <h1>React Modal</h1>

      <button type="button" onClick={openModal}>
        Open Modal
      </button>

      <Modal show={showModal} handleClose={closeModal}>
        <h2>Modal Title</h2>
        <p>This is the modal content.</p>
      </Modal>
    </main>
  );
}

export default Dashboard;
