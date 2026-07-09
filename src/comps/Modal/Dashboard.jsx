import React, { useState } from "react";
import Modal from "./Modal";
import Form from "../Form/Form";

const Dashboard = () => {
  const [showModal, setShowModal] = useState(false);

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <h1>Dashboard</h1>
        <button
          onClick={() => {
            setShowModal(true);
          }}
        >
          Open Modal
        </button>
      </div>

      <Modal renderModal={showModal} hideModal={closeModal}>
        <Form hideModal={closeModal} />
      </Modal>
    </>
  );
};

export default Dashboard;
