const express = require("express");
const cors = require("cors");
const clothesRoutes = require("./routes/clothesRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "clothes_service", status: "ok" });
});

app.use("/", clothesRoutes);
app.use(errorHandler);

module.exports = app;
