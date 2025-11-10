const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

const names = [
  { id: 1, name: "Eniola", age: 15 },
  { id: 2, name: "Tayo", age: 10 },
];

app.get("/api/names", (req, res) => {
  // Names sample data
  console.log(names);
});

app.get("/api/names/:id", (req, res) => {
  const id = Number(req.params.id);
  const filteredObj = names.find(name => name.id === id);
  console.log(filteredObj);
});
app.get("/", (req, res) => {
  // Server response
  res.send("This is my express assignment.");
});

app.listen(PORT, () => {
  console.log(`Running on localhost:${PORT}`);
});
