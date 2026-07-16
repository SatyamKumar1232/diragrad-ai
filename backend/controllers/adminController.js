const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Course = require("../models/Course");
const Internship = require("../models/Internship");
const Roadmap = require("../models/Roadmap");
const Application = require("../models/Application");

// @desc    Get all users (?search=, pagination)
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getUsers = asyncHandler(async (req, res) => {
  const { search, page = 1, limit = 20 } = req.query;
  const query = {};
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [users, total] = await Promise.all([
    User.find(query).skip(skip).limit(Number(limit)).sort("-createdAt"),
    User.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    count: users.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
    data: users,
  });
});

// @desc    Update a user (role, isActive)
// @route   PUT /api/admin/users/:id
// @access  Private/Admin
exports.updateUser = asyncHandler(async (req, res) => {
  const { role, isActive } = req.body;
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { ...(role && { role }), ...(isActive !== undefined && { isActive }) },
    { new: true, runValidators: true }
  );
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.status(200).json({ success: true, data: user });
});

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.status(200).json({ success: true, message: "User deleted" });
});

// @desc    Dashboard analytics summary
// @route   GET /api/admin/analytics
// @access  Private/Admin
exports.getAnalytics = asyncHandler(async (req, res) => {
  const [totalUsers, totalCourses, totalInternships, totalRoadmaps, totalApplications, verifiedUsers] =
    await Promise.all([
      User.countDocuments(),
      Course.countDocuments(),
      Internship.countDocuments(),
      Roadmap.countDocuments(),
      Application.countDocuments(),
      User.countDocuments({ isVerified: true }),
    ]);

  res.status(200).json({
    success: true,
    data: {
      totalUsers,
      verifiedUsers,
      totalCourses,
      totalInternships,
      totalRoadmaps,
      totalApplications,
    },
  });
});
