import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // 📦 Создаём экземпляр API с токеном
  const api = axios.create({
    baseURL: "http://localhost:3000/api",
  });

  api.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // 📥 Загрузка всех ресурсов
  const loadResources = async () => {
    try {
      const res = await api.get("/resources");
      setResources(res.data);
    } catch (err) {
      console.error(err);
      alert("Ошибка загрузки данных");
      setError("Не удалось загрузить ресурсы.");
    } finally {
      setLoading(false);
    }
  };

  // ➕ Добавление ресурса
  const addResource = async (e) => {
    e.preventDefault();
    if (!title || !content) return alert("Заполни все поля!");

    try {
      await api.post("/resources", { title, content });
      setTitle("");
      setContent("");
      loadResources();
    } catch (err) {
      console.error(err);
      alert("Ошибка добавления ресурса");
    }
  };

  useEffect(() => {
    loadResources();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📘 Ресурсы</h2>

      <form onSubmit={addResource} style={styles.form}>
        <input
          type="text"
          placeholder="Название"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <textarea
          placeholder="Описание"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={styles.textarea}
        />
        <button type="submit" style={styles.button}>
          Добавить ресурс
        </button>
      </form>

      {loading ? (
        <p>Загрузка...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <div style={styles.list}>
          {resources.length === 0 ? (
            <p>Нет ресурсов. Добавь первый!</p>
          ) : (
            resources.map((r) => (
              <div key={r.id} style={styles.card}>
                <h3>{r.title}</h3>
                <p>{r.content}</p>
                <small>
                  Создано: {new Date(r.createdAt).toLocaleString()}
                </small>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// 🎨 Простые стили
const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    padding: "20px",
    color: "#fff",
    background: "rgba(10, 15, 30, 0.85)",
    borderRadius: "12px",
    boxShadow: "0 0 15px rgba(0,0,0,0.4)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
  },
  textarea: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    minHeight: "80px",
  },
  button: {
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "0.2s",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  card: {
    background: "#1a1f33",
    padding: "15px",
    borderRadius: "8px",
  },
};
