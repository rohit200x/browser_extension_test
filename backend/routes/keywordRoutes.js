const express = require("express");
const router = express.Router();
const keywordController = require("../controllers/keywordController");

router.get("/", keywordController.getKeywords);
router.post("/", keywordController.createKeyword);
router.delete("/:id", keywordController.deleteKeyword);

module.exports = router;
