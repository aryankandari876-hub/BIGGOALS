const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("BIGGOALS Backend Running Successfully!");
});
  
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "BIGGOALS Database Connected Successfully!"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`BIGGOALS Backend running on port ${PORT}`);
});
