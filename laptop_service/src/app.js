const express = require("express");
const cors = require("cors");
const laptopRoutes = require("./routes/laptopRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "laptop_service", status: "ok" });
});

app.use("/", laptopRoutes);
app.use(errorHandler);

module.exports = app;
