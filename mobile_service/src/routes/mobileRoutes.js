const express = require("express");
const controller = require("../controllers/mobileController");

const router = express.Router();

router.get("/mobiles", controller.getAll);
router.get("/mobiles/:id", controller.getById);
router.post("/mobiles", controller.create);
router.put("/mobiles/:id", controller.update);

module.exports = router;
