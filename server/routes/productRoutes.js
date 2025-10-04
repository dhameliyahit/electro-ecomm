const express = require("express");
const formidable = require("express-formidable");
const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
} = require("../controllers/productController");

const router = express.Router();

// CRUD routes with formidable middleware for image upload
router.post("/", formidable(), createProduct);         // create product
router.get("/", getAllProducts);                        // get all products
router.get("/:id", getProductById);                     // get single product
router.put("/:id", formidable(), updateProduct);       // update product
router.delete("/:id", deleteProduct);                  // delete product

module.exports = router;
