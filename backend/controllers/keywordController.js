const Keyword = require("../models/Keyword");
const Extension = require("../models/Extension");
const { calculateRiskScore } = require("../services/riskScoring");
const BlockedDeveloper = require("../models/BlockedDeveloper");
const AuditLog = require("../models/AuditLog");

exports.getKeywords = async (req, res) => {
  try {
    const keywords = await Keyword.find().sort({ createdAt: -1 });
    res.json(keywords);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createKeyword = async (req, res) => {
  try {
    const { term } = req.body;
    if (!term) {
      return res.status(400).json({ message: "Keyword term is required" });
    }

    const keyword = await Keyword.create({ term });
    await AuditLog.create({
      type: "KEYWORDS_CHANGE",
      details: { action: "create", term },
    });

    res.status(201).json(keyword);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteKeyword = async (req, res) => {
  try {
    const keyword = await Keyword.findByIdAndDelete(req.params.id);
    if (!keyword) {
      return res.status(404).json({ message: "Keyword not found" });
    }

    await AuditLog.create({
      type: "KEYWORDS_CHANGE",
      details: { action: "delete", term: keyword.term },
    });

    res.json({ message: "Keyword deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
