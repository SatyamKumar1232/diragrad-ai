const express = require("express");
const router = express.Router();
const { getMyProfile, updateMyProfile } = require("../controllers/profileController");
const { protect } = require("../middlewares/authMiddleware");

router.get("/", protect, getMyProfile);
router.put("/", protect, updateMyProfile);

module.exports = router;
