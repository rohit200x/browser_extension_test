const app = require("./app");
const config = require("./config/env");
const cron = require("node-cron");
const { fetchFirefoxExtensions } = require("./services/firefoxService");
const { scrapeChromeExtensions } = require("./cron/chromeScraper");
const { rescoreAllExtensions } = require("./cron/rescore");

const PORT = config.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
// In server.js (temporarily)
const Extension = require("./models/Extension");
async function seedData() {
  await Extension.deleteMany({});
  await Extension.insertMany([
    {
      store: "chrome",
      extensionId: "ext1",
      name: "Sample Extension",
      developer: "Test Dev",
      riskLabel: "low",
      users: 1000,
      rating: 4.5,
    },
    {
      store: "firefox",
      extensionId: "ext2",
      name: "Another Extension",
      developer: "Mozilla",
      riskLabel: "medium",
      users: 500,
      rating: 4.0,
    },
  ]);
  console.log("Test data inserted!");
}
seedData();
// Schedule cron jobs
cron.schedule(config.CRON_FIREFOX_SCAN, fetchFirefoxExtensions);
cron.schedule(config.CRON_CHROME_SCAN, scrapeChromeExtensions);
cron.schedule(config.CRON_RESCORE, rescoreAllExtensions);
