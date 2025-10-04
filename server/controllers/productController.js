const Product = require("../models/Product");
const Category = require("../models/Category");
const fs = require("fs");

// CREATE PRODUCT
const createProduct = async (req, res) => {
    try {
        const { name, price, description, category, stock, brand } = req.fields;
        const { image } = req.files;

        // validate category
        const cat = await Category.findById(category);
        if (!cat) return res.status(400).json({ message: "Invalid category" });

        // convert image to base64
        let base64Image = "";
        if (image) {
            const fileData = fs.readFileSync(image.path);
            base64Image = `data:${image.type};base64,${fileData.toString("base64")}`;
        }

        const product = await Product.create({
            name,
            brand,
            price,
            description,
            category,
            stock: stock || 0,
            image: base64Image
        });

        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL PRODUCTS
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate("category").sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET SINGLE PRODUCT
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate("category");
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {
    try {
        const { name, price, description, category, stock, brand } = req.fields;
        const { image } = req.files;

        const updateData = { name, price, description, category, stock, brand };

        if (image) {
            const fileData = fs.readFileSync(image.path);
            updateData.image = `data:${image.type};base64,${fileData.toString("base64")}`;
        }

        const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
            runValidators: true,
        });

        if (!product) return res.status(404).json({ message: "Product not found" });

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
};
