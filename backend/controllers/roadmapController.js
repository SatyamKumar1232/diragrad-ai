const asyncHandler = require("express-async-handler");
const Roadmap = require("../models/Roadmap");

// @desc    Get all roadmaps (supports ?category= & ?search= & pagination)
// @route   GET /api/roadmaps
// @access  Public
exports.getRoadmaps = asyncHandler(async (req, res) => {
  const { category, search, page = 1, limit = 12 } = req.query;
  const query = { isPublished: true };

  if (category) query.category = category;
  if (search) query.title = { $regex: search, $options: "i" };

  const skip = (Number(page) - 1) * Number(limit);

  const [roadmaps, total] = await Promise.all([
    Roadmap.find(query).skip(skip).limit(Number(limit)).sort("-createdAt"),
    Roadmap.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    count: roadmaps.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
    data: roadmaps,
  });
});

// @desc    Get a single roadmap by slug
// @route   GET /api/roadmaps/:slug
// @access  Public
exports.getRoadmapBySlug = asyncHandler(async (req, res) => {
  const roadmap = await Roadmap.findOne({ slug: req.params.slug });
  if (!roadmap) {
    res.status(404);
    throw new Error("Roadmap not found");
  }
  res.status(200).json({ success: true, data: roadmap });
});

// @desc    Create a roadmap
// @route   POST /api/roadmaps
// @access  Private/Admin
exports.createRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await Roadmap.create(req.body);
  res.status(201).json({ success: true, data: roadmap });
});

// @desc    Update a roadmap
// @route   PUT /api/roadmaps/:id
// @access  Private/Admin
exports.updateRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await Roadmap.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!roadmap) {
    res.status(404);
    throw new Error("Roadmap not found");
  }
  res.status(200).json({ success: true, data: roadmap });
});

// @desc    Delete a roadmap
// @route   DELETE /api/roadmaps/:id
// @access  Private/Admin
exports.deleteRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await Roadmap.findByIdAndDelete(req.params.id);
  if (!roadmap) {
    res.status(404);
    throw new Error("Roadmap not found");
  }
  res.status(200).json({ success: true, message: "Roadmap deleted" });
});
