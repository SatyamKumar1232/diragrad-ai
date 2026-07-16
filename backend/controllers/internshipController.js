const asyncHandler = require("express-async-handler");
const Internship = require("../models/Internship");

// @desc    Get all internships (supports ?search= & ?location= & pagination)
// @route   GET /api/internships
// @access  Public
exports.getInternships = asyncHandler(async (req, res) => {
  const { search, location, page = 1, limit = 12 } = req.query;
  const query = { isActive: true };

  if (search) query.title = { $regex: search, $options: "i" };
  if (location) query.location = { $regex: location, $options: "i" };

  const skip = (Number(page) - 1) * Number(limit);

  const [internships, total] = await Promise.all([
    Internship.find(query)
      .populate("company", "name logo")
      .skip(skip)
      .limit(Number(limit))
      .sort("deadline"),
    Internship.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    count: internships.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
    data: internships,
  });
});

// @desc    Get single internship
// @route   GET /api/internships/:id
// @access  Public
exports.getInternship = asyncHandler(async (req, res) => {
  const internship = await Internship.findById(req.params.id).populate("company", "name logo website");
  if (!internship) {
    res.status(404);
    throw new Error("Internship not found");
  }
  res.status(200).json({ success: true, data: internship });
});

// @desc    Create internship
// @route   POST /api/internships
// @access  Private/Admin
exports.createInternship = asyncHandler(async (req, res) => {
  const internship = await Internship.create(req.body);
  res.status(201).json({ success: true, data: internship });
});

// @desc    Update internship
// @route   PUT /api/internships/:id
// @access  Private/Admin
exports.updateInternship = asyncHandler(async (req, res) => {
  const internship = await Internship.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!internship) {
    res.status(404);
    throw new Error("Internship not found");
  }
  res.status(200).json({ success: true, data: internship });
});

// @desc    Delete internship
// @route   DELETE /api/internships/:id
// @access  Private/Admin
exports.deleteInternship = asyncHandler(async (req, res) => {
  const internship = await Internship.findByIdAndDelete(req.params.id);
  if (!internship) {
    res.status(404);
    throw new Error("Internship not found");
  }
  res.status(200).json({ success: true, message: "Internship deleted" });
});
