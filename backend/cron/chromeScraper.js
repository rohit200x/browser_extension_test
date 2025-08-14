const playwright = require("playwright");
const Extension = require("../models/Extension");
const Keyword = require("../models/Keyword");
const { calculateRiskScore } = require("../services/riskScoring");
const AuditLog = require("../models/AuditLog");
const config = require("../config/env");

const CHROME_STORE_URL =
  "https://chrome.google.com/webstore/category/extensions";
const DELAY_MS = config.SCRAPER_DELAY_MS;

async function scrapeChromeExtensions() {
  const browser = await playwright.chromium.launch({
    headless: config.SCRAPER_HEADLESS,
  });
  const context = await browser.newContext();
  const page = await context.newPage();

  const queries = config.CHROME_SEED_QUERIES.split(",");

  for (const query of queries) {
    try {
      await page.goto(
        `${CHROME_STORE_URL}?search=${encodeURIComponent(query)}`
      );
      await page.waitForTimeout(DELAY_MS);

      const extensions = await page.$$eval(
        'a.a-u[href^="/webstore/detail/"]',
        (links) => {
          return links.slice(0, 10).map((link) => {
            const url = new URL(link.href);
            const extensionId = url.pathname.split("/")[3];
            return {
              extensionId,
              url: link.href,
              name: link.querySelector("h2")?.textContent.trim(),
              developer: link.querySelector("div.C0d3Qe")?.textContent.trim(),
              rating:
                parseFloat(link.querySelector("span.DDpb6b")?.textContent) ||
                null,
              users: link.querySelector("span.wbIuYe")?.textContent.trim(),
              description: link
                .querySelector("div.C0d3Qe + div")
                ?.textContent.trim(),
            };
          });
        }
      );

      for (const ext of extensions) {
        if (!ext.extensionId) continue;

        try {
          await page.goto(ext.url);
          await page.waitForTimeout(DELAY_MS);

          const details = await page.evaluate(() => {
            const versionEl = document.querySelector(".h8hOq");
            const updatedEl = document.querySelector(".h8hOq + div");
            const permissionsBtn = document.querySelector(
              '[aria-label^="See more permissions"]'
            );

            return {
              version: versionEl?.textContent.replace("Version", "").trim(),
              lastUpdated: updatedEl?.textContent.replace("Updated", "").trim(),
              categories: Array.from(
                document.querySelectorAll(".VfPpkd-BIzmGd")
              ).map((el) => el.textContent.trim()),
              permissions: permissionsBtn
                ? Array.from(document.querySelectorAll(".VfPpkd-BIzmGd")).map(
                    (el) => el.textContent.trim()
                  )
                : [],
            };
          });

          const existing = await Extension.findOne({
            store: "chrome",
            extensionId: ext.extensionId,
          });

          const extensionData = {
            store: "chrome",
            extensionId: ext.extensionId,
            name: ext.name,
            developer: ext.developer,
            description: ext.description,
            rating: ext.rating,
            users: parseUsersCount(ext.users),
            version: details.version,
            lastUpdated: parseChromeDate(details.lastUpdated),
            categories: details.categories,
            permissions: details.permissions,
          };

          if (existing) {
            const changes = detectChanges(existing, extensionData);
            if (changes.length > 0) {
              extensionData.lastChangeSummary = changes;
              await Extension.updateOne(
                { _id: existing._id },
                { $set: extensionData }
              );
              await logAudit("UPDATE", existing._id, { changes });
            }
          } else {
            const newExtension = await Extension.create(extensionData);
            await logAudit("INGEST", newExtension._id, { source: "chrome" });
          }
        } catch (err) {
          console.error(
            `Error scraping extension ${ext.extensionId}:`,
            err.message
          );
        }
      }
    } catch (err) {
      console.error(`Error scraping query ${query}:`, err.message);
    }
  }

  await browser.close();
}

function parseUsersCount(str) {
  if (!str) return null;
  const num = parseFloat(str.replace(/,/g, ""));
  if (str.includes("K")) return num * 1000;
  if (str.includes("M")) return num * 1000000;
  return num;
}

function parseChromeDate(str) {
  if (!str) return null;
  const months = {
    Jan: 0,
    Feb: 1,
    Mar: 2,
    Apr: 3,
    May: 4,
    Jun: 5,
    Jul: 6,
    Aug: 7,
    Sep: 8,
    Oct: 9,
    Nov: 10,
    Dec: 11,
  };
  const parts = str.split(" ");
  if (parts.length === 3) {
    const [month, day, year] = parts;
    return new Date(year, months[month], day.replace(",", ""));
  }
  return null;
}

function detectChanges(oldExt, newExt) {
  const changes = [];
  const fields = [
    "name",
    "developer",
    "description",
    "version",
    "rating",
    "users",
  ];

  fields.forEach((field) => {
    if (oldExt[field]?.toString() !== newExt[field]?.toString()) {
      changes.push({
        field,
        from: oldExt[field],
        to: newExt[field],
      });
    }
  });

  return changes;
}

async function logAudit(type, extensionRef, details) {
  await AuditLog.create({
    type,
    extensionRef,
    details,
  });
}

module.exports = { scrapeChromeExtensions };
