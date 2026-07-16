const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    studentAvatar: { type: String, default: "" },
    companyName: { type: String, default: "" },
    companyLogo: { type: String, default: "" },
    role: { type: String, default: "" },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    message: { type: String, required: true },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Testimonial", testimonialSchema);
