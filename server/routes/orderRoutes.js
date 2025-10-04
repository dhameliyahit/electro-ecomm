const express = require("express");
const { protect, admin } = require("../middleware/authMiddleware");
const {
    createOrder,
    getAllOrders,
    getUserOrders,
    updateOrderStatus,
    deleteOrder,
    confirmOrder
} = require("../controllers/orderController");

const router = express.Router();

// User routes (protected)
router.post("/create", protect, createOrder);         // checkout
router.post("/confirm", protect, confirmOrder);
router.get("/my-orders", protect, getUserOrders);     // logged-in user's orders
router.post("/status", protect,)
// Admin routes (protected + admin)
router.get("/", protect, getAllOrders);        // all orders
router.put("/:orderId/status", protect, updateOrderStatus); // update status
router.delete("/:orderId", protect, admin, deleteOrder);            // delete order

module.exports = router;
