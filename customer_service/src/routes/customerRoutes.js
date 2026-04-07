const express = require("express");
const controller = require("../controllers/customerController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/search", authMiddleware, controller.search);
router.post("/cart", authMiddleware, controller.createCart);
router.get("/cart", authMiddleware, controller.getCart);
router.post("/cart/add", authMiddleware, controller.addToCart);

module.exports = router;
