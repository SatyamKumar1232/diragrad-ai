const asyncHandler = require("express-async-handler");
const Profile = require("../models/Profile");

// @desc    Get logged-in user's profile
// @route   GET /api/profile
// @access  Private
exports.getMyProfile = asyncHandler(async (req, res) => {
  let profile = await Profile.findOne({ user: req.user._id }).populate(
    "roadmapProgress.roadmap",
    "title slug category"
  );

  // Safety net in case a profile wasn't created at registration time
  if (!profile) {
    profile = await Profile.create({ user: req.user._id });
  }

  res.status(200).json({ success: true, data: profile });
});

// @desc    Update logged-in user's profile
// @route   PUT /api/profile
// @access  Private
exports.updateMyProfile = asyncHandler(async (req, res) => {
  const profile = await Profile.findOneAndUpdate({ user: req.user._id }, req.body, {
    new: true,
    upsert: true,
    runValidators: true,
  });
  res.status(200).json({ success: true, data: profile });
});
