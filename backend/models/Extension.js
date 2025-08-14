const mongoose = require("mongoose");

const extensionSchema = new mongoose.Schema(
  {
    store: { type: String, enum: ["chrome", "firefox"], required: true },
    extensionId: { type: String, required: true },
    name: { type: String, required: true },
    developer: { type: String, required: true },
    description: { type: String },
    permissions: { type: [String], default: [] },
    rating: { type: Number },
    users: { type: Number },
    version: { type: String },
    lastUpdated: { type: Date },
    categories: { type: [String], default: [] },
    keywordsMatched: { type: [String], default: [] },
    riskScore: { type: Number, default: 0 },
    riskLabel: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "low",
    },
    rulesFired: { type: [String], default: [] },
    lastChangeSummary: { type: [Object] },
  },
  { timestamps: true }
);

extensionSchema.index({ store: 1, extensionId: 1 }, { unique: true });
extensionSchema.index({
  name: "text",
  description: "text",
  developer: "text",
  keywordsMatched: "text",
});

module.exports = mongoose.model("Extension", extensionSchema);
