import { useEffect, useState } from "react";
import Card from "./Card.jsx";

const TYPES = ["Fogo", "Água", "Planta", "Elétrico", "Psíquico", "Normal"];

export default function App() {
  const [cards, setCards] = useState([]);
  const [error, setError] = useState(null);
  const [formError, setFormError] = useState(null);
  const [sending, setSending] = useState(false);

  const [name, setName] = useState("");
  const [type, setType] = useState(TYPES[0]);
  const [attack, setAttack] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/api/cartas")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setCards)
      .catch((err) => setError(err.message));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError(null);
    setSending(true);
    try {
      const res = await fetch("http://localhost:3000/api/cartas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, attack: Number(attack) }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const card = await res.json();
      setCards([...cards, card]);
      setName("");
      setType(TYPES[0]);
      setAttack("");
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSending(false);
    }
  }

  async function handleDelete(id) {
    setFormError(null);
    try {
      const res = await fetch(`http://localhost:3000/api/cartas/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setCards(cards.filter((c) => c.id !== id));
    } catch (err) {
      setFormError(err.message);
    }
  }

  if (error) return <p className="error">{error}</p>;

  return (
    <main>
      <h1>Cartas</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">— tipo —</option>
          {TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Ataque"
          value={attack}
          onChange={(e) => setAttack(e.target.value)}
        />
        <button type="submit" disabled={sending}>
          {sending ? "A enviar…" : "Adicionar"}
        </button>
      </form>
      {formError && <p className="error">{formError}</p>}

      <ul className="cards">
        {cards.map((card) => (
          <Card key={card.id} {...card} onDelete={() => handleDelete(card.id)} />
        ))}
      </ul>
    </main>
  );
}
