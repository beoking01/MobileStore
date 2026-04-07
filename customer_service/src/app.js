const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "customer_service", status: "ok" });
});

app.use("/", authRoutes);
app.use("/", customerRoutes);
app.use(errorHandler);

module.exports = app;
