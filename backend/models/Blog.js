const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    coverImage: { type: String, default: "" },
    excerpt: { type: String, default: "" },
    content: { type: String, required: true },
    tags: [{ type: String }],
    isPublished: { type: Boolean, default: false },
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);
