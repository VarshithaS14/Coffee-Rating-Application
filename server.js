const express = require("express");
const cors = require("cors");
const db = require("./database");
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/coffees", (req, res) => {
  db.all("SELECT * FROM coffees", [], (err, rows) => res.json(rows));
});

app.post("/api/coffees/:id/vote", (req, res) => {
  db.run("UPDATE coffees SET votes = votes + 1 WHERE id = ?", [req.params.id], () => {
    db.get("SELECT * FROM coffees WHERE id = ?", [req.params.id], (err, row) => res.json(row));
  });
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));