const { fetchFirefoxExtensions } = require("../services/firefoxService");
const { scrapeChromeExtensions } = require("../cron/chromeScraper");
const { rescoreAllExtensions } = require("../cron/rescore");

exports.refreshFirefox = async (req, res) => {
  try {
    await fetchFirefoxExtensions();
    res.json({ message: "Firefox extensions refresh initiated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.refreshChrome = async (req, res) => {
  try {
    await scrapeChromeExtensions();
    res.json({ message: "Chrome extensions scrape initiated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.rescoreExtensions = async (req, res) => {
  try {
    await rescoreAllExtensions();
    res.json({ message: "Rescore initiated for all extensions" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
