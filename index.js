import express from "express";
const app = express();
const PORT = 6000;

app.use(express.json());

let teadata = [];
let nextid = 1;

app.post("/tea", (req, res) => {
  const { name, price } = req.body;
  const newTea = { id: nextid++, name, price };
  teadata.push(newTea);
  res.status(201).send(newTea);
});

app.get("/tea", (req, res) => {
  res.status(200).send(teadata);
});

app.get("/tea/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const tea = teadata.find((t) => t.id === id);
  if (!tea) {
    return res.status(404).send({ error: "Tea not found" });
  }
  res.status(200).send(tea);
});

app.put("/tea/:id", (req, res) => {
  const teaId = parseInt(req.params.id);
  const tea = teadata.find((t) => t.id === teaId);
  if (!tea) {
    return res.status(404).send({ error: "Tea not found" });
  }
  const { name, price } = req.body;
  if (name) tea.name = name;
  if (price) tea.price = price;
  res.send(200).send(tea);
});

app.delete("/tea/:id", (req, res) => {
  const teaId = parseInt(req.params.id);
  const teaIndex = teadata.findIndex((t) => t.id === teaId);
  if (teaIndex === -1) {
    return res.status(404).send({ error: "Tea not found" });
  }
  teadata.splice(teaIndex, 1);
  return res.status(204).send({ error: "Tea not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
