const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
    createCart,
    getCartByUser,
    addProductToCart,
    updateProductQuantity,
    removeProductFromCart,
    clearCart,
} = require("../controllers/cartController");

const router = express.Router();

// All routes protected, userId from token
router.post("/create", protect, createCart);
router.get("/", protect, getCartByUser);
router.post("/add", protect, addProductToCart);
router.put("/update", protect, updateProductQuantity);
router.delete("/remove", protect, removeProductFromCart);
router.delete("/clear", protect, clearCart);

module.exports = router;
