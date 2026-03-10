import React, { useState } from "react";

export function EditModal({ isOpen, onClose, onConfirm, post }) {
  const [title, setTitle] = useState(post?.title || "");
  const [content, setContent] = useState(post?.content || "");

  if (!isOpen) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3 style={titleModalStyle}>Edit item</h3>
        <div style={inputGroup}>
          <label>Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputField}
          />
        </div>
        <div style={inputGroup}>
          <label>Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={textareaField}
          />
        </div>
        <div style={buttonGroup}>
          <button onClick={onClose} style={cancelBtn}>
            Cancel
          </button>
          <button onClick={() => onConfirm(title, content)} style={saveBtn}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

// ADICIONE ESSES ESTILOS NO FINAL DO ARQUIVO PARA TIRAR OS ERROS VERMELHOS:
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(119, 119, 119, 0.8)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};
const modalStyle = {
  backgroundColor: "#fff",
  padding: "24px",
  borderRadius: "16px",
  width: "90%",
  maxWidth: "660px",
};
const titleModalStyle = {
  fontSize: "22px",
  fontWeight: "700",
  marginBottom: "24px",
};
const inputGroup = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  marginBottom: "16px",
};
const inputField = {
  padding: "8px",
  borderRadius: "8px",
  border: "1px solid #777",
};
const textareaField = {
  padding: "8px",
  borderRadius: "8px",
  border: "1px solid #777",
  minHeight: "100px",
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
  cursor: "pointer",
};
const saveBtn = {
  padding: "8px 30px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#47B960",
  color: "#fff",
  cursor: "pointer",
};
