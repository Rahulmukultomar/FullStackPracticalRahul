// server.js
const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const FILE = "./data.json";

function readData() {
  const data = fs.readFileSync(FILE);
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// GET all users
app.get("/users", (req, res) => {
  const users = readData();
  res.json(users);
});

// GET user by id
app.get("/users/:id", (req, res) => {
  const users = readData();
  const user = users.find(u => u.id == req.params.id);

  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
});

// POST create user
app.post("/users", (req, res) => {
  const users = readData();

  const newUser = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email
  };

  users.push(newUser);
  writeData(users);

  res.status(201).json(newUser);
});

// PUT update full user
app.put("/users/:id", (req, res) => {
  const users = readData();
  const index = users.findIndex(u => u.id == req.params.id);

  if (index === -1) return res.status(404).json({ message: "User not found" });

  users[index] = {
    id: users[index].id,
    name: req.body.name,
    email: req.body.email
  };

  writeData(users);
  res.json(users[index]);
});

// PATCH update partial user
app.patch("/users/:id", (req, res) => {
  const users = readData();
  const user = users.find(u => u.id == req.params.id);

  if (!user) return res.status(404).json({ message: "User not found" });

  if (req.body.name) user.name = req.body.name;
  if (req.body.email) user.email = req.body.email;

  writeData(users);
  res.json(user);
});

// DELETE user
app.delete("/users/:id", (req, res) => {
  let users = readData();
  const exists = users.find(u => u.id == req.params.id);

  if (!exists) return res.status(404).json({ message: "User not found" });

  users = users.filter(u => u.id != req.params.id);
  writeData(users);

  res.json({ message: "User deleted successfully" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});