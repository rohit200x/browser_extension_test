require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI,
  AMO_BASE_URL: process.env.AMO_BASE_URL || "https://addons.mozilla.org/api/v5",
  CHROME_SEED_QUERIES:
    process.env.CHROME_SEED_QUERIES || "security,wallet,bank,pdf",
  BLOCKED_DEVELOPERS_SEED: process.env.BLOCKED_DEVELOPERS_SEED || "",
  CRON_FIREFOX_SCAN: process.env.CRON_FIREFOX_SCAN || "0 2 * * *",
  CRON_CHROME_SCAN: process.env.CRON_CHROME_SCAN || "0 3 * * *",
  CRON_RESCORE: process.env.CRON_RESCORE || "0 4 * * *",
  SCRAPER_HEADLESS: process.env.SCRAPER_HEADLESS !== "false",
  SCRAPER_DELAY_MS: parseInt(process.env.SCRAPER_DELAY_MS) || 1500,
};
