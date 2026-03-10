import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export function RegisterModal() {
  const [nameInput, setNameInput] = useState("");
  const { setUserName } = useAuth();

  const handleEnter = () => {
    if (nameInput.trim()) {
      setUserName(nameInput.trim());
      localStorage.setItem("userName", nameInput.trim());
    }
  };

  const isButtonDisabled = !nameInput.trim();

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2 style={titleStyle}>Welcome to CodeLeap network!</h2>

        <div style={inputGroup}>
          <label style={labelStyle}>Please enter your username</label>
          <input
            placeholder="John doe"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            style={inputField}
          />
        </div>

        <div style={buttonContainer}>
          <button
            onClick={handleEnter}
            disabled={isButtonDisabled}
            style={{
              ...buttonStyle,
              backgroundColor: isButtonDisabled ? "#ccc" : "#7695EC",
              cursor: isButtonDisabled ? "not-allowed" : "pointer",
            }}
          >
            ENTER
          </button>
        </div>
      </div>
    </div>
  );
}

// Estilos para o Modal centralizado
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "#DDDDDD",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

const modalStyle = {
  backgroundColor: "#FFFFFF",
  padding: "24px",
  height: "205px",
  with: "500px",
  borderRadius: "16px",
  width: "90%",
  maxWidth: "500px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
};

const titleStyle = {
  fontSize: "22px",
  fontWeight: "700",
  marginBottom: "24px",
  color: "#000",
};
const inputGroup = { display: "flex", flexDirection: "column", gap: "8px" };
const labelStyle = { fontSize: "16px", color: "#000" };
const inputField = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginTop: "8px",
};
const buttonContainer = {
  display: "flex",
  justifyContent: "flex-end",
  marginTop: "16px",
};
const buttonStyle = {
  padding: "8px 30px",
  borderRadius: "8px",
  border: "none",
  color: "#fff",
  fontWeight: "700",
};
