const Extension = require("../models/Extension");
const { calculateRiskScore } = require("../services/riskScoring");
const Keyword = require("../models/Keyword");
const BlockedDeveloper = require("../models/BlockedDeveloper");
const AuditLog = require("../models/AuditLog");

exports.getExtensions = async (req, res) => {
  try {
    const {
      q,
      browser,
      risk,
      keywordMatch,
      sort = "createdAt",
      order = "desc",
      page = 1,
      limit = 10,
      dateFrom,
      dateTo,
    } = req.query;

    const query = {};

    if (q) query.$text = { $search: q };
    if (browser) query.store = browser;
    if (risk) query.riskLabel = risk;
    if (keywordMatch === "true") query.keywordsMatched = { $ne: [] };
    if (keywordMatch === "false") query.keywordsMatched = { $size: 0 };
    if (dateFrom || dateTo) {
      query.createdAt = {};
      if (dateFrom) query.createdAt.$gte = new Date(dateFrom);
      if (dateTo) query.createdAt.$lte = new Date(dateTo);
    }

    const skip = (page - 1) * limit;
    const sortOption = { [sort]: order === "asc" ? 1 : -1 };

    const extensions = await Extension.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Extension.countDocuments(query);

    res.json({
      data: extensions,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getExtensionDetails = async (req, res) => {
  try {
    const extension = await Extension.findById(req.params.id);
    if (!extension) {
      return res.status(404).json({ message: "Extension not found" });
    }
    res.json(extension);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getExtensions = async (req, res) => {
  try {
    const extensions = await Extension.find({});

    if (!extensions.length) {
      return res.status(200).json({
        data: [],
        message: "No extensions found",
        pagination: {
          total: 0,
          pages: 0,
        },
      });
    }

    res.json({
      data: extensions,
      pagination: {
        total: extensions.length,
        pages: 1,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
