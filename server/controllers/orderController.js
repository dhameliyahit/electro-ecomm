const Order = require("../models/Order");
const Razorpay = require("razorpay");

// Initialize Razorpay instance
const razorpay = new Razorpay({
    key_id: "rzp_test_RP4A8xS0GqnDod",
    key_secret: "X4eL1WjPLkMs1z40JtkUSIhr",
});

// CREATE ORDER (checkout)
const createOrder = async (req, res) => {
    try {
        const userId = req.user._id;
        const cartItems = req.body.products;

        // Validate cart items
        if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        let totalAmount = 0;

        // Map products and calculate total
        const products = cartItems.map(item => {
            if (!item._id || !item.qty || !item.price) {
                throw new Error("Invalid product data in cart");
            }
            totalAmount += item.price * item.qty;
            return {
                product: item._id,
                quantity: item.qty
            };
        });

        // Create Razorpay order
        const razorpayOrder = await razorpay.orders.create({
            amount: totalAmount * 100, // amount in paise
            currency: "INR",
            receipt: `order_${Date.now()}`,
        });

        // Save order in database
        const order = await Order.create({
            user: userId,
            products,
            totalAmount,
            status: "pending",
            razorpayOrderId: razorpayOrder.id
        });

        res.status(201).json({
            _id: order._id,
            user: order.user,
            products: order.products,
            totalAmount: order.totalAmount,
            status: order.status,
            razorpayOrderId: razorpayOrder.id,
            currency: "INR"
        });

    } catch (error) {
        console.error("Order creation error:", error);
        res.status(500).json({ message: error.message });
    }
};

const confirmOrder = async (req, res) => {
    try {
        const { orderId, paymentDetails } = req.body;

        if (!orderId || !paymentDetails) {
            return res.status(400).json({ message: "Order ID and payment details are required" });
        }

        // Update order status
        const order = await Order.findByIdAndUpdate(
            orderId,
            {
                status: "paid",
                paymentDetails, // save payment info if you want
            },
            { new: true }
        ).populate("products.product", "name price");

        if (!order) return res.status(404).json({ message: "Order not found" });

        res.json({ message: "Payment confirmed", order });
    } catch (err) {
        console.error("Confirm order error:", err);
        res.status(500).json({ message: "Server error" });
    }
};




// GET ALL ORDERS (admin only)
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("products.product", "name price")
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ORDERS FOR LOGGED-IN USER
const getUserOrders = async (req, res) => {
    try {
        const userId = req.user._id;

        const orders = await Order.find({ user: userId })
            .populate("products.product", "name price")
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE ORDER STATUS (admin only)
const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        const order = await Order.findByIdAndUpdate(
            orderId,
            { status },
            { new: true, runValidators: true }
        )

        if (!order) return res.status(404).json({ message: "Order not found" });

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE ORDER (admin only)
const deleteOrder = async (req, res) => {
    try {
        const { orderId } = req.params;

        const order = await Order.findByIdAndDelete(orderId);
        if (!order) return res.status(404).json({ message: "Order not found" });

        res.json({ message: "Order deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createOrder,
    getAllOrders,
    getUserOrders,
    updateOrderStatus,
    deleteOrder,
    confirmOrder
};
