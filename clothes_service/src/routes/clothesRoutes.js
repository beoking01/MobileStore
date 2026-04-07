const express = require("express");
const controller = require("../controllers/clothesController");

const router = express.Router();

router.get("/clothes", controller.getAll);
router.get("/clothes/:id", controller.getById);
router.post("/clothes", controller.create);
router.put("/clothes/:id", controller.update);

module.exports = router;
