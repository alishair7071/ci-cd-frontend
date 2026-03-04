import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadMessages() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/get-messages`);
      if (!res.ok) throw new Error("Failed to load");
      const data = await res.json();
      setMessages(data.messages || []);
    } catch (e) {
      console.error(e);
      setError("Could not load messages");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMessages();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const res = await fetch(`${API_URL}/add-message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error("Failed to add");
      const data = await res.json();
      setMessages(data.messages || []);
      setText("");
    } catch (e) {
      console.error(e);
      setError("Could not add message");
    }
  }

  return (
    <div className="app">
      <h1>CI/CD Demo App</h1>

      <form onSubmit={handleAdd} className="form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New message"
        />
        <button type="submit">Add</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <ul className="list">
        {messages.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
