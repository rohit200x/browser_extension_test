const axios = require("axios");
const Extension = require("../models/Extension");
const Keyword = require("../models/Keyword");
const { calculateRiskScore } = require("./riskScoring");
const AuditLog = require("../models/AuditLog");
const config = require("../config/env");

const AMO_API_URL = config.AMO_BASE_URL;
const DELAY_MS = 1000;

async function fetchFirefoxExtensions() {
  try {
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      const response = await axios.get(
        `https://addons.mozilla.org/api/v5/addons/search/?page=${page}&page_size=50`
      );
      const { results, next } = response.data;

      for (const addon of results) {
        await processFirefoxAddon(addon);
        await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
      }

      hasMore = !!next;
      page++;
    }
  } catch (error) {
    console.error("Error fetching Firefox extensions:", error.message);
  }
}

async function processFirefoxAddon(addon) {
  try {
    const existing = await Extension.findOne({
      store: "firefox",
      extensionId: addon.id,
    });

    const extensionData = {
      store: "firefox",
      extensionId: addon.id,
      name: addon.name,
      developer: addon.authors?.[0]?.name || "Unknown",
      description: addon.summary,
      rating: addon.ratings?.average || null,
      users: addon.weekly_downloads || addon.users || null,
      version: addon.current_version?.version,
      lastUpdated: addon.last_updated ? new Date(addon.last_updated) : null,
      categories: addon.categories
        ? Object.values(addon.categories).flat()
        : [],
      permissions: addon.current_version?.files?.[0]?.permissions || [],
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
      await logAudit("INGEST", newExtension._id, { source: "firefox" });
    }
  } catch (err) {
    console.error(`Error processing Firefox addon ${addon.id}:`, err.message);
  }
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

module.exports = { fetchFirefoxExtensions };
