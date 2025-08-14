const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["INGEST", "UPDATE", "SCORE_CHANGE", "KEYWORDS_CHANGE"],
      required: true,
    },
    extensionRef: { type: mongoose.Schema.Types.ObjectId, ref: "Extension" },
    details: { type: Object },
  },
  { timestamps: true }
);

module.exports = mongoose.model("AuditLog", auditLogSchema);
