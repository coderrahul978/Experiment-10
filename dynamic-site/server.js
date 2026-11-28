const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory data (resets when the app restarts)
const messages = [];

app.get("/api/messages", (req, res) => {
  res.json(messages);
});

app.post("/api/messages", (req, res) => {
  const { name, text } = req.body;
  if (!name || !text) return res.status(400).json({ message: "Name and text required" });
  messages.push({ name, text, time: new Date().toLocaleString() });
  res.status(201).json({ message: "Saved" });
});

app.get("/api/time", (req, res) => {
  res.json({ serverTime: new Date().toString() });
});

// Heroku provides the port through process.env.PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));