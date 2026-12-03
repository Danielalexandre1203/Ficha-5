const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

const cards = [
  { name: "Pikachu", type: "Elétrico", attack: 55 },
  { name: "Charmander", type: "Fogo", attack: 52 },
  { name: "Squirtle", type: "Água", attack: 48 },
  { name: "Bulbasaur", type: "Planta", attack: 49 },
];

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send('<h1>Server das cartas</h1><p><a href="/cartas">/cartas</a> · <a href="/api/cartas">/api/cartas</a></p>');
});

app.get("/api/cartas", (req, res) => {
  res.json(cards);
});

app.post("/api/cartas", (req, res) => {
  console.log("POST /api/cartas", req.body);
  const card = {
    name: req.body.name,
    type: req.body.type,
    attack: Number(req.body.attack) || 0,
  };
  cards.push(card);
  res.status(201).json(card);
});

app.get("/cartas", (req, res) => {
  const items = cards
    .map((c) => `<li><strong>${c.name}</strong> (${c.type}) · ataque ${c.attack}</li>`)
    .join("");
  res.send(`<h1>Cartas</h1><ul>${items}</ul>`);
});

app.listen(PORT, () => {
  console.log(`Server em http://localhost:${PORT}`);
});
