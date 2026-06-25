const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./coffee.db");

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS coffees (id INTEGER PRIMARY KEY, name TEXT, votes INTEGER)`);
  db.get("SELECT COUNT(*) as count FROM coffees", (err, row) => {
    if (row.count === 0) {
      db.run("INSERT INTO coffees (name, votes) VALUES ('Espresso', 0), ('Latte', 0)");
    }
  });
});
module.exports = db;