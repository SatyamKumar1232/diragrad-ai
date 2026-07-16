const mongoose = require("mongoose");

const roadmapSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: { type: String, required: true }, // e.g. Full Stack, Data Science
    description: { type: String, default: "" },
    duration: { type: String, required: true }, // e.g. "6 months"
    difficulty: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
    skills: [{ type: String }],
    steps: [
      {
        title: String,
        description: String,
        resources: [String],
        order: Number,
      },
    ],
    icon: { type: String, default: "" },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Roadmap", roadmapSchema);
