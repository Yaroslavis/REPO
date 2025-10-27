import { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Успешная регистрация!");
      } else {
        setMessage(`❌ Ошибка: ${data.error}`);
      }
    } catch {
      setMessage("⚠️ Ошибка соединения с сервером.");
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        color: "#fff",
        flexDirection: "column",
      }}
    >
      <h1 style={{ marginBottom: "20px", fontSize: "2rem" }}>Регистрация</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "rgba(255,255,255,0.1)",
          padding: "30px",
          borderRadius: "10px",
          display: "flex",
          flexDirection: "column",
          width: "300px",
          gap: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.3)",
        }}
      >
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "none",
            outline: "none",
          }}
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "none",
            outline: "none",
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#3b82f6",
            border: "none",
            padding: "10px",
            borderRadius: "5px",
            color: "white",
            cursor: "pointer",
            transition: "0.2s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#2563eb")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#3b82f6")}
        >
          Зарегистрироваться
        </button>
      </form>

      {message && (
        <p style={{ marginTop: "15px", color: "#fbbf24", fontWeight: "bold" }}>
          {message}
        </p>
      )}
    </div>
  );
}
