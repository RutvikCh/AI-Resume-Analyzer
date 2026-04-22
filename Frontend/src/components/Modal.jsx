// =======================================
// FILE: client/src/components/Modal.jsx
// =======================================

const Modal = ({ title, children, onClose }) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)"
      }}
    >
      <div
        style={{
          background: "white",
          width: "90%",
          maxWidth: "500px",
          margin: "100px auto",
          padding: "20px",
          borderRadius: "10px"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between"
          }}
        >
          <h3>{title}</h3>

          <button
            onClick={onClose}
            style={{
              width: "auto",
              background: "#dc2626",
              padding: "8px 12px"
            }}
          >
            X
          </button>
        </div>

        <div style={{ marginTop: "20px" }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;