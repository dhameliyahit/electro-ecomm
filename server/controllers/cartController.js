const Cart = require("../models/Cart");

// CREATE CART for a user (if not exists)
const createCart = async (req, res) => {
    try {
        const { userId } = req.body;

        // check if cart already exists
        let cart = await Cart.findOne({ user: userId });
        if (cart) {
            return res.status(400).json({ message: "Cart already exists for this user" });
        }

        cart = await Cart.create({ user: userId, products: [] });
        res.status(201).json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET CART for a user
const getCartByUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const cart = await Cart.findOne({ user: userId }).populate("products.product");
        if (!cart) return res.status(404).json({ message: "Cart not found" });
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ADD PRODUCT TO CART (or update quantity if exists)
const addProductToCart = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;

        let cart = await Cart.findOne({ user: userId });
        if (!cart) {
            // create cart if not exists
            cart = await Cart.create({ user: userId, products: [] });
        }

        const productIndex = cart.products.findIndex(p => p.product.toString() === productId);

        if (productIndex > -1) {
            // product exists, update quantity
            cart.products[productIndex].quantity += quantity;
        } else {
            // add new product
            cart.products.push({ product: productId, quantity });
        }

        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE QUANTITY of a specific product
const updateProductQuantity = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;

        const cart = await Cart.findOne({ user: userId });
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        const product = cart.products.find(p => p.product.toString() === productId);
        if (!product) return res.status(404).json({ message: "Product not in cart" });

        product.quantity = quantity;
        await cart.save();

        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// REMOVE PRODUCT from cart
const removeProductFromCart = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        const cart = await Cart.findOne({ user: userId });
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        cart.products = cart.products.filter(p => p.product.toString() !== productId);
        await cart.save();

        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// CLEAR ALL ITEMS from cart
const clearCart = async (req, res) => {
    try {
        const { userId } = req.body;

        const cart = await Cart.findOne({ user: userId });
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        cart.products = [];
        await cart.save();

        res.json({ message: "Cart cleared successfully", cart });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createCart,
    getCartByUser,
    addProductToCart,
    updateProductQuantity,
    removeProductFromCart,
    clearCart,
};
