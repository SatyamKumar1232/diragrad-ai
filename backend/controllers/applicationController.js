const asyncHandler = require("express-async-handler");
const Application = require("../models/Application");

// @desc    Get logged-in user's applications (job tracker board, ?status=)
// @route   GET /api/applications
// @access  Private
exports.getMyApplications = asyncHandler(async (req, res) => {
  const query = { user: req.user._id };
  if (req.query.status) query.status = req.query.status;

  const applications = await Application.find(query)
    .populate({ path: "internship", populate: { path: "company", select: "name logo" } })
    .sort("-createdAt");

  res.status(200).json({ success: true, count: applications.length, data: applications });
});

// @desc    Add an internship to the tracker
// @route   POST /api/applications
// @access  Private
exports.addApplication = asyncHandler(async (req, res) => {
  const { internship, status, notes } = req.body;
  if (!internship) {
    res.status(400);
    throw new Error("internship id is required");
  }

  const application = await Application.create({
    user: req.user._id,
    internship,
    status: status || "saved",
    notes,
    appliedAt: status === "applied" ? new Date() : undefined,
  });

  res.status(201).json({ success: true, data: application });
});

// @desc    Update application status/notes
// @route   PUT /api/applications/:id
// @access  Private
exports.updateApplication = asyncHandler(async (req, res) => {
  const update = { ...req.body };
  if (update.status === "applied") update.appliedAt = new Date();

  const application = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    update,
    { new: true, runValidators: true }
  );
  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }
  res.status(200).json({ success: true, data: application });
});

// @desc    Remove an application from the tracker
// @route   DELETE /api/applications/:id
// @access  Private
exports.deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }
  res.status(200).json({ success: true, message: "Application removed" });
});
