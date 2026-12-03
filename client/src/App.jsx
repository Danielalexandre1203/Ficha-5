import { useEffect, useState } from "react";
import Card from "./Card.jsx";

export default function App() {
  const [cards, setCards] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/cartas")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setCards)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="error">{error}</p>;

  return (
    <main>
      <h1>Cartas</h1>
      <ul className="cards">
        {cards.map((card, i) => (
          <Card key={i} {...card} />
        ))}
      </ul>
    </main>
  );
}
