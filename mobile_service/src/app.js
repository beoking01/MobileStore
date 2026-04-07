const express = require("express");
const cors = require("cors");
const mobileRoutes = require("./routes/mobileRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "mobile_service", status: "ok" });
});

app.use("/", mobileRoutes);
app.use(errorHandler);

module.exports = app;
