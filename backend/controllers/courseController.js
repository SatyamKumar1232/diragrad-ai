const asyncHandler = require("express-async-handler");
const Course = require("../models/Course");

// @desc    Get all courses (supports ?category= & ?level= & ?search= & pagination)
// @route   GET /api/courses
// @access  Public
exports.getCourses = asyncHandler(async (req, res) => {
  const { category, level, search, page = 1, limit = 12 } = req.query;
  const query = { isPublished: true };

  if (category) query.category = category;
  if (level) query.level = level;
  if (search) query.title = { $regex: search, $options: "i" };

  const skip = (Number(page) - 1) * Number(limit);

  const [courses, total] = await Promise.all([
    Course.find(query).skip(skip).limit(Number(limit)).sort("-createdAt"),
    Course.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    count: courses.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
    data: courses,
  });
});

// @desc    Get single course by slug
// @route   GET /api/courses/:slug
// @access  Public
exports.getCourseBySlug = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug });
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }
  res.status(200).json({ success: true, data: course });
});

// @desc    Create course
// @route   POST /api/courses
// @access  Private/Admin
exports.createCourse = asyncHandler(async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json({ success: true, data: course });
});

// @desc    Update course
// @route   PUT /api/courses/:id
// @access  Private/Admin
exports.updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }
  res.status(200).json({ success: true, data: course });
});

// @desc    Delete course
// @route   DELETE /api/courses/:id
// @access  Private/Admin
exports.deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }
  res.status(200).json({ success: true, message: "Course deleted" });
});
