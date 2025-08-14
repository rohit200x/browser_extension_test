const express = require("express");
const router = express.Router();
const extensionController = require("../controllers/extensionController");

router.get("/", extensionController.getExtensions);
router.get("/:id", extensionController.getExtensionDetails);

module.exports = router;
