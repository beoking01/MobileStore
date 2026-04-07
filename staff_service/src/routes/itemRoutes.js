const express = require("express");
const itemController = require("../controllers/itemController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/items", authMiddleware, itemController.listItems);
router.post("/items", authMiddleware, itemController.addItem);
router.put("/items/:id", authMiddleware, itemController.updateItem);

module.exports = router;
