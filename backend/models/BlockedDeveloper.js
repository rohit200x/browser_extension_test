const mongoose = require("mongoose");

const blockedDeveloperSchema = new mongoose.Schema(
  {
    nameOrId: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BlockedDeveloper", blockedDeveloperSchema);
