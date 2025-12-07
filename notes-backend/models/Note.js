const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    description: {
      type: String,
      default: ""
    },
    category: {
      type: String,
      default: "general",
      trim: true,
      index: true
    }
  },
  { timestamps: true }
);

// Create a text index to enable basic text search on title & description
noteSchema.index({ title: "text", description: "text", category: "text" });

module.exports = mongoose.model("Note", noteSchema);
