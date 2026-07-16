const asyncHandler = require("express-async-handler");
const Testimonial = require("../models/Testimonial");

// @desc    Get all testimonials (?featured=true for homepage)
// @route   GET /api/testimonials
// @access  Public
exports.getTestimonials = asyncHandler(async (req, res) => {
  const query = req.query.featured === "true" ? { isFeatured: true } : {};
  const testimonials = await Testimonial.find(query).sort("-createdAt");
  res.status(200).json({ success: true, count: testimonials.length, data: testimonials });
});

// @desc    Create testimonial
// @route   POST /api/testimonials
// @access  Private/Admin
exports.createTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.create(req.body);
  res.status(201).json({ success: true, data: testimonial });
});

// @desc    Update testimonial
// @route   PUT /api/testimonials/:id
// @access  Private/Admin
exports.updateTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!testimonial) {
    res.status(404);
    throw new Error("Testimonial not found");
  }
  res.status(200).json({ success: true, data: testimonial });
});

// @desc    Delete testimonial
// @route   DELETE /api/testimonials/:id
// @access  Private/Admin
exports.deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
  if (!testimonial) {
    res.status(404);
    throw new Error("Testimonial not found");
  }
  res.status(200).json({ success: true, message: "Testimonial deleted" });
});
