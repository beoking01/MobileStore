const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const itemRoutes = require("./routes/itemRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "staff_service", status: "ok" });
});

app.use("/", authRoutes);
app.use("/", itemRoutes);
app.use(errorHandler);

module.exports = app;
