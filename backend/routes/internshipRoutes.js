const express = require("express");
const router = express.Router();
const {
  getInternships,
  getInternship,
  createInternship,
  updateInternship,
  deleteInternship,
} = require("../controllers/internshipController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

router.get("/", getInternships);
router.get("/:id", getInternship);
router.post("/", protect, adminOnly, createInternship);
router.put("/:id", protect, adminOnly, updateInternship);
router.delete("/:id", protect, adminOnly, deleteInternship);

module.exports = router;
