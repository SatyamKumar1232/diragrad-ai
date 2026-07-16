const express = require("express");
const router = express.Router();
const { getCompanies, createCompany, deleteCompany } = require("../controllers/companyController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

router.get("/", getCompanies);
router.post("/", protect, adminOnly, createCompany);
router.delete("/:id", protect, adminOnly, deleteCompany);

module.exports = router;
