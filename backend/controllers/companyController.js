const asyncHandler = require("express-async-handler");
const Company = require("../models/Company");

// @desc    Get all companies
// @route   GET /api/companies
// @access  Public
exports.getCompanies = asyncHandler(async (req, res) => {
  const companies = await Company.find().sort("name");
  res.status(200).json({ success: true, count: companies.length, data: companies });
});

// @desc    Create company
// @route   POST /api/companies
// @access  Private/Admin
exports.createCompany = asyncHandler(async (req, res) => {
  const company = await Company.create(req.body);
  res.status(201).json({ success: true, data: company });
});

// @desc    Delete company
// @route   DELETE /api/companies/:id
// @access  Private/Admin
exports.deleteCompany = asyncHandler(async (req, res) => {
  const company = await Company.findByIdAndDelete(req.params.id);
  if (!company) {
    res.status(404);
    throw new Error("Company not found");
  }
  res.status(200).json({ success: true, message: "Company deleted" });
});
