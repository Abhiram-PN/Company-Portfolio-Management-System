const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Abhi@2007",
  database: "company_portfolio"
});
db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected");
  }
});

app.get("/companies", (req, res) => {
  db.query("SELECT * FROM companies", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

app.post("/companies", (req, res) => {
  const { name, industry, location, website, description } = req.body;

  db.query(
    "INSERT INTO companies(name,industry,location,website,description) VALUES (?,?,?,?,?)",
    [name, industry, location, website, description],
    (err, result) => {
      if (err) throw err;
      res.json("Company Added");
    }
  );
});

app.delete("/companies/:id", (req, res) => {
  db.query(
    "DELETE FROM companies WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) throw err;
      res.json("Company Deleted");
    }
  );
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});