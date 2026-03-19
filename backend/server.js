const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://db:27017/testdb");

app.get("/api", (req, res) => {
  res.send("API working");
});

app.listen(5000, () => console.log("Server running"));