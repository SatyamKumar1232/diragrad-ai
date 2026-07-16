const asyncHandler = require("express-async-handler");
const Bookmark = require("../models/Bookmark");

// @desc    Get logged-in user's bookmarks (optionally ?itemType=)
// @route   GET /api/bookmarks
// @access  Private
exports.getMyBookmarks = asyncHandler(async (req, res) => {
  const query = { user: req.user._id };
  if (req.query.itemType) query.itemType = req.query.itemType;

  const bookmarks = await Bookmark.find(query).populate("itemId").sort("-createdAt");
  res.status(200).json({ success: true, count: bookmarks.length, data: bookmarks });
});

// @desc    Add a bookmark
// @route   POST /api/bookmarks
// @access  Private
exports.addBookmark = asyncHandler(async (req, res) => {
  const { itemType, itemId } = req.body;
  if (!itemType || !itemId) {
    res.status(400);
    throw new Error("itemType and itemId are required");
  }

  const bookmark = await Bookmark.findOneAndUpdate(
    { user: req.user._id, itemType, itemId },
    { user: req.user._id, itemType, itemId },
    { new: true, upsert: true }
  );
  res.status(201).json({ success: true, data: bookmark });
});

// @desc    Remove a bookmark
// @route   DELETE /api/bookmarks/:id
// @access  Private
exports.removeBookmark = asyncHandler(async (req, res) => {
  const bookmark = await Bookmark.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!bookmark) {
    res.status(404);
    throw new Error("Bookmark not found");
  }
  res.status(200).json({ success: true, message: "Bookmark removed" });
});
