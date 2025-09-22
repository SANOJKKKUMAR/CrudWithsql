// users.js (simple demo code)
const express = require("express");
const mysql = require("mysql2/promise");
const app = express();

app.use(express.json());

// DB connection config
async function getDB() {
  return await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Sanoj&500r7",
    database: "BusBook"
  });
}

// 1. Insert User (POST)
app.post("/users", async (req, res) => {
  try {
    const { name, email } = req.body;
    const db = await getDB();
    const [result] = await db.execute(
      "INSERT INTO Users (name, email) VALUES (?, ?)",
      [name, email]
    );
    res.json({ message: "✅ User inserted", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Update User (PUT)
app.put("/users/:id", async (req, res) => {
  try {
    const { name, email } = req.body;
    const { id } = req.params;
    const db = await getDB();
    const [result] = await db.execute(
      "UPDATE Users SET name=?, email=? WHERE id=?",
      [name, email, id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "❌ User not found" });
    }
    res.json({ message: "✅ User updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Delete User (DELETE)
app.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const db = await getDB();
    const [result] = await db.execute("DELETE FROM Users WHERE id=?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "❌ User not found" });
    }
    res.json({ message: "✅ User deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(3000, () => console.log("🚀 Server running on port 3000"));
