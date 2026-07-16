const asyncHandler = require("express-async-handler");
const Blog = require("../models/Blog");

// @desc    Get all published blogs (?search=, pagination)
// @route   GET /api/blogs
// @access  Public
exports.getBlogs = asyncHandler(async (req, res) => {
  const { search, page = 1, limit = 9 } = req.query;
  const query = { isPublished: true };
  if (search) query.title = { $regex: search, $options: "i" };

  const skip = (Number(page) - 1) * Number(limit);
  const [blogs, total] = await Promise.all([
    Blog.find(query).skip(skip).limit(Number(limit)).sort("-publishedAt"),
    Blog.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    count: blogs.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
    data: blogs,
  });
});

// @desc    Get single blog by slug
// @route   GET /api/blogs/:slug
// @access  Public
exports.getBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug, isPublished: true }).populate(
    "author",
    "name avatar"
  );
  if (!blog) {
    res.status(404);
    throw new Error("Blog post not found");
  }
  res.status(200).json({ success: true, data: blog });
});

// @desc    Create blog
// @route   POST /api/blogs
// @access  Private/Admin
exports.createBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.create({ ...req.body, author: req.user._id });
  res.status(201).json({ success: true, data: blog });
});

// @desc    Update blog
// @route   PUT /api/blogs/:id
// @access  Private/Admin
exports.updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!blog) {
    res.status(404);
    throw new Error("Blog post not found");
  }
  res.status(200).json({ success: true, data: blog });
});

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// @access  Private/Admin
exports.deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findByIdAndDelete(req.params.id);
  if (!blog) {
    res.status(404);
    throw new Error("Blog post not found");
  }
  res.status(200).json({ success: true, message: "Blog post deleted" });
});
