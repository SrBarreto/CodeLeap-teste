import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { api } from "../services/api";
import { PostItem } from "./PostItem";

export function MainScreen() {
  const { userName } = useAuth();
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const loadPosts = async () => {
    try {
      const data = await api.getPosts();
      // Ordena: mais recentes primeiro
      const sorted = data.results.sort(
        (a, b) => new Date(b.created_datetime) - new Date(a.created_datetime),
      );
      setPosts(sorted);
    } catch (error) {
      console.error("Erro ao carregar posts", error);
    }
  };
  useEffect(() => {
    // Criamos uma função interna para evitar erros de renderização
    const fetchData = async () => {
      await loadPosts();
    };

    fetchData();
  }, []); // Os colchetes vazios são OBRIGATÓRIOS para não dar loop infinito

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    await api.createPost(userName, title, content);
    setTitle("");
    setContent("");
    loadPosts();
  };

  // Verifica se o botão deve estar desativado
  const isButtonDisabled = !title.trim() || !content.trim();

  return (
    <div style={containerStyle}>
      {/* Cabeçalho Azul do Topo */}
      <header style={headerAppStyle}>
        <h1 style={{ fontSize: "22px" }}>CodeLeap Network</h1>
      </header>

      <div style={{ padding: "24px" }}>
        {/* Formulário de Criação (O quadrado branco do topo) */}
        <section style={formBoxStyle}>
          <h3 style={{ marginBottom: "24px" }}>What's on your mind?</h3>

          <form onSubmit={handleCreatePost}>
            <div style={inputGroup}>
              <label style={labelStyle}>Title</label>
              <input
                placeholder="Hello world"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={inputField}
              />
            </div>

            <div style={inputGroup}>
              <label style={labelStyle}>Content</label>
              <textarea
                placeholder="Content here"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={textareaField}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                type="submit"
                disabled={isButtonDisabled}
                style={{
                  ...buttonStyle,
                  backgroundColor: isButtonDisabled ? "#ccc" : "#7695EC",
                  cursor: isButtonDisabled ? "not-allowed" : "pointer",
                }}
              >
                Create
              </button>
            </div>
          </form>
        </section>

        {/* Lista de Posts */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {posts.map((post) => (
            <PostItem
              key={post.id}
              post={post}
              currentUser={userName}
              onRefresh={loadPosts}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// --- ESTILOS ---

const containerStyle = {
  width: "800px",
  height: "1080px",
  margin: "0 auto",
  padding: "24px",
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  position: "relative",
};

const headerAppStyle = {
  width: "100%",
  height: "80px",
  backgroundColor: "#7695EC",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  paddingLeft: "37px",
  fontWeight: "600",
};

const formBoxStyle = {
  border: "1px solid #999",
  padding: "24px",
  borderRadius: "16px",
  marginTop: "8px",
  width: "100%",
  boxSizing: "border-box",
};

const inputGroup = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  marginBottom: "16px",
};

const labelStyle = {
  fontSize: "16px",
  fontWeight: "400",
};

const inputField = {
  padding: "8px",
  borderRadius: "8px",
  border: "1px solid #777",
  outline: "none",
};

const textareaField = {
  padding: "8px",
  borderRadius: "8px",
  border: "1px solid #777",
  minHeight: "74px",
  resize: "none",
  outline: "none",
};

const buttonStyle = {
  color: "#fff",
  border: "none",
  padding: "8px 32px",
  borderRadius: "8px",
  fontWeight: "bold",
  textTransform: "uppercase",
};
