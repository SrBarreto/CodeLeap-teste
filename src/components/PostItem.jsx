import React, { useState } from "react";
import { api } from "../services/api";
import { DeleteModal } from "./DeleteModal";
import { EditModal } from "./EditModal";

export function PostItem({ post, currentUser, onRefresh }) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false); // Adicionado

  const isOwner = post.username === currentUser;

  const handleDelete = async () => {
    try {
      await api.deletePost(post.id);
      setIsDeleteModalOpen(false);
      onRefresh();
    } catch (error) {
      console.error("Erro ao deletar:", error);
      alert("Error deleting post");
    }
  };

  // Função para salvar a edição
  const handleUpdate = async (newTitle, newContent) => {
    try {
      await api.updatePost(post.id, newTitle, newContent);
      setIsEditModalOpen(false);
      onRefresh();
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      alert("Error updating post");
    }
  };

  return (
    <>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, fontSize: "22px" }}>{post.title}</h3>

          {isOwner && (
            <div style={actionsStyle}>
              <button
                onClick={() => setIsDeleteModalOpen(true)}
                style={deleteBtn}
              >
                🗑️
              </button>
              {/* Agora ele abre o modal de edição */}
              <button onClick={() => setIsEditModalOpen(true)} style={editBtn}>
                ✏️
              </button>
            </div>
          )}
        </div>

        <div style={contentStyle}>
          <div style={infoRowStyle}>
            <span style={usernameStyle}>@{post.username}</span>
            <span>25 minutes ago</span>
          </div>
          <p>{post.content}</p>
        </div>
      </div>

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
      />

      <EditModal
        key={post.id} // <--- ISSO resolve o problema de sincronização!
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onConfirm={handleUpdate}
        post={post}
      />
    </>
  );
}

// Estilos que faltavam no seu objeto
const cardStyle = {
  with: "752px",
  height: "334px",
  left: "560px",
  border: "1px solid #999",
  borderRadius: "16px",
  marginTop: "24px",
  overflow: "hidden",
  backgroundColor: "#fff",
};
const contentStyle = { padding: "24px" };
const usernameStyle = { fontWeight: "700", fontSize: "18px", color: "#777777" };
const headerStyle = {
  backgroundColor: "#7695EC",
  padding: "20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  color: "white",
};
const actionsStyle = { display: "flex", gap: "20px" };
const deleteBtn = {
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: "20px",
};
const editBtn = {
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: "20px",
};
const infoRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  color: "#777",
  marginBottom: "15px",
};
