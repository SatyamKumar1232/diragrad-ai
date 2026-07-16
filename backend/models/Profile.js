const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    headline: { type: String, default: "" },
    bio: { type: String, default: "" },
    location: { type: String, default: "" },
    phone: { type: String, default: "" },
    education: [
      {
        institution: String,
        degree: String,
        field: String,
        startYear: Number,
        endYear: Number,
      },
    ],
    skills: [{ type: String }],
    resumeUrl: { type: String, default: "" },
    resumeScore: { type: Number, default: 0, min: 0, max: 100 },
    careerGoal: { type: String, default: "" },
    socialLinks: {
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      portfolio: { type: String, default: "" },
    },
    roadmapProgress: [
      {
        roadmap: { type: mongoose.Schema.Types.ObjectId, ref: "Roadmap" },
        progressPercent: { type: Number, default: 0 },
        startedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
