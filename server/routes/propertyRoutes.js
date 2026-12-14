const express = require("express");
const propertyController = require("../controllers/propertyController");
const { verifyToken, verifyRole } = require("../middleware/auth");

const router = express.Router();
router.use(verifyToken, verifyRole(["landlord"]));
router.get("/", propertyController.list);
router.post("/", propertyController.create);
router.put("/:id", propertyController.update);
router.delete("/:id", propertyController.remove);

module.exports = router;
