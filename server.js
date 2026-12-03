const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const FILE = path.join(__dirname, "cartas.json");

// Lê as cartas do ficheiro ao arrancar
let cards = JSON.parse(fs.readFileSync(FILE, "utf8"));

function saveCards() {
  fs.writeFileSync(FILE, JSON.stringify(cards, null, 2));
}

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
  const { name, type } = req.body;
  if (!name || !name.trim() || !type || !type.trim()) {
    return res.status(400).json({ error: "A carta precisa de nome e tipo" });
  }
  const nextId = cards.reduce((max, c) => Math.max(max, c.id || 0), 0) + 1;
  const card = {
    id: nextId,
    name: name.trim(),
    type: type.trim(),
    attack: Number(req.body.attack) || 0,
  };
  cards.push(card);
  saveCards();
  res.status(201).json(card);
});

app.delete("/api/cartas/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = cards.some((c) => c.id === id);
  if (!exists) {
    return res.status(404).json({ error: "Carta não encontrada" });
  }
  cards = cards.filter((c) => c.id !== id);
  saveCards();
  res.status(204).end();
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
