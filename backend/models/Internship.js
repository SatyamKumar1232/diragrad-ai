const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
    location: { type: String, default: "Remote" },
    salary: { type: String, default: "" }, // e.g. "$25/hr" or "₹40,000/mo"
    deadline: { type: Date, required: true },
    description: { type: String, default: "" },
    requiredSkills: [{ type: String }],
    applyLink: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Internship", internshipSchema);
