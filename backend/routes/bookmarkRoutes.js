const express = require("express");
const router = express.Router();
const { getMyBookmarks, addBookmark, removeBookmark } = require("../controllers/bookmarkController");
const { protect } = require("../middlewares/authMiddleware");

router.get("/", protect, getMyBookmarks);
router.post("/", protect, addBookmark);
router.delete("/:id", protect, removeBookmark);

module.exports = router;
