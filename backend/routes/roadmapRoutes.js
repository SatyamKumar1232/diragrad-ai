const express = require("express");
const router = express.Router();
const {
  getRoadmaps,
  getRoadmapBySlug,
  createRoadmap,
  updateRoadmap,
  deleteRoadmap,
} = require("../controllers/roadmapController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

router.get("/", getRoadmaps);
router.get("/:slug", getRoadmapBySlug);
router.post("/", protect, adminOnly, createRoadmap);
router.put("/:id", protect, adminOnly, updateRoadmap);
router.delete("/:id", protect, adminOnly, deleteRoadmap);

module.exports = router;
