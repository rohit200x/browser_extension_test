const SUSPICIOUS_PERMISSIONS = [
  "all_urls",
  "tabs",
  "webRequest",
  "webRequestBlocking",
  "clipboardRead",
  "clipboardWrite",
  "downloads",
  "management",
];

function calculateRiskScore(extension, keywords, blockedDevelopers) {
  let score = 0;
  const rulesFired = [];

  // Check suspicious permissions
  const suspiciousPerms = extension.permissions.filter((perm) =>
    SUSPICIOUS_PERMISSIONS.includes(perm)
  );
  if (suspiciousPerms.length > 0) {
    score += 2;
    rulesFired.push(...suspiciousPerms.map((p) => `perm:${p}`));
  }

  // Check keyword matches
  if (keywords.length > 0) {
    score += 1;
    rulesFired.push(`kw:${keywords[0]}`);
  }

  // Check blocked developers
  if (
    blockedDevelopers.some((bd) =>
      extension.developer.toLowerCase().includes(bd.toLowerCase())
    )
  ) {
    score += 2;
    rulesFired.push(`blocked_dev:${extension.developer}`);
  }

  // Determine label
  let label = "low";
  if (score >= 4) label = "high";
  else if (score >= 2) label = "medium";

  return { score, label, rulesFired };
}

module.exports = { calculateRiskScore };
