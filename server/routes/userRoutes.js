const express = require("express");
const {
    registerUser,
    loginUser,
    getAllUsers,
    getUserProfile,
    getUserById,
    updateUser,
    deleteUser
} = require("../controllers/userController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected routes
router.get("/profile", protect, getUserProfile);

// Admin routes
router.get("/", protect, admin, getAllUsers);          // Get all users
router.get("/:id", protect, admin, getUserById);       // Get single user
router.put("/:id", protect, admin, updateUser);        // Update user
router.delete("/:id", protect, admin, deleteUser);     // Delete user

module.exports = router;
