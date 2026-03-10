export function DeleteModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3 style={titleStyle}>Are you sure you want to delete this item?</h3>

        <div style={buttonGroup}>
          <button onClick={onClose} style={cancelBtn}>
            Cancel
          </button>
          <button onClick={onConfirm} style={deleteBtn}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// Estilos baseados no Figma (sem absolute fixo)
const overlayStyle = {
  position: "fixed", // Garante que ele fique sobre a tela
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)", // Fundo escuro
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999, // Fica na frente de tudo
};

const modalStyle = {
  backgroundColor: "#fff",
  padding: "24px",
  borderRadius: "16px",
  width: "90%",
  maxWidth: "660px",
  border: "1px solid #999",
};

const titleStyle = {
  fontSize: "22px",
  fontWeight: "700",
  marginBottom: "40px",
};

const buttonGroup = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "16px",
};

const cancelBtn = {
  padding: "8px 30px",
  borderRadius: "8px",
  border: "1px solid #999",
  backgroundColor: "#fff",
  fontWeight: "700",
  cursor: "pointer",
};

const deleteBtn = {
  padding: "8px 30px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#FF5151", // Vermelho do Figma
  color: "#fff",
  fontWeight: "700",
  cursor: "pointer",
};
