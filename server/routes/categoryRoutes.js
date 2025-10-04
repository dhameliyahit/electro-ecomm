const express = require("express");
const {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
} = require("../controllers/categoryController");

const router = express.Router();

// CRUD routes
router.post("/", createCategory);          // create
router.get("/", getAllCategories);        // read all
router.get("/:id", getCategoryById);      // read one
router.put("/:id", updateCategory);       // update
router.delete("/:id", deleteCategory);    // delete

module.exports = router;
