const Extension = require("../models/Extension");
const Keyword = require("../models/Keyword");
const BlockedDeveloper = require("../models/BlockedDeveloper");
const { calculateRiskScore } = require("../services/riskScoring");
const AuditLog = require("../models/AuditLog");

async function rescoreAllExtensions() {
  try {
    const keywords = await Keyword.find();
    const blockedDevelopers = await BlockedDeveloper.find();

    const extensions = await Extension.find();
    for (const extension of extensions) {
      await rescoreExtension(extension, keywords, blockedDevelopers);
    }
  } catch (error) {
    console.error("Error during rescore:", error);
  }
}

async function rescoreExtension(extension, keywords, blockedDevelopers) {
  const keywordList = keywords.map((k) => k.term);
  const blockedDevList = blockedDevelopers.map((bd) => bd.nameOrId);

  // Find matched keywords
  const matchedKeywords = keywordList.filter(
    (kw) =>
      extension.name.toLowerCase().includes(kw.toLowerCase()) ||
      extension.description.toLowerCase().includes(kw.toLowerCase()) ||
      extension.developer.toLowerCase().includes(kw.toLowerCase())
  );

  // Calculate new score
  const { score, label, rulesFired } = calculateRiskScore(
    extension,
    matchedKeywords,
    blockedDevList
  );

  // Check if score changed
  if (extension.riskScore !== score || extension.riskLabel !== label) {
    const oldScore = extension.riskScore;
    const oldLabel = extension.riskLabel;

    extension.riskScore = score;
    extension.riskLabel = label;
    extension.rulesFired = rulesFired;
    extension.keywordsMatched = matchedKeywords;

    await extension.save();

    await AuditLog.create({
      type: "SCORE_CHANGE",
      extensionRef: extension._id,
      details: {
        from: { score: oldScore, label: oldLabel },
        to: { score, label },
        rulesFired,
      },
    });
  }
}

module.exports = { rescoreAllExtensions };
