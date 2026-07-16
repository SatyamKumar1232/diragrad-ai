const express = require("express");
const router = express.Router();
const { getUsers, updateUser, deleteUser, getAnalytics } = require("../controllers/adminController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

// All routes below require an authenticated admin
router.use(protect, adminOnly);

router.get("/analytics", getAnalytics);
router.get("/users", getUsers);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

module.exports = router;
