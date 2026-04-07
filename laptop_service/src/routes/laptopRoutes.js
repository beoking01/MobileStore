const express = require("express");
const controller = require("../controllers/laptopController");

const router = express.Router();

router.get("/laptops", controller.getAll);
router.get("/laptops/:id", controller.getById);
router.post("/laptops", controller.create);
router.put("/laptops/:id", controller.update);

module.exports = router;
