const express = require("express");
const router = express.Router();
const scraperController = require("../controllers/scraperController");

router.post("/firefox", scraperController.refreshFirefox);
router.post("/chrome", scraperController.refreshChrome);
router.post("/rescore", scraperController.rescoreExtensions);

module.exports = router;
