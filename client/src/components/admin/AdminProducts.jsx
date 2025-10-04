// src/components/admin/AdminProducts.jsx
import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        category: "",
        stock: "",
        image: null,
    });
    const [editId, setEditId] = useState(null);

    // Fetch all products
    const fetchProducts = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(`${BASE_URL}/api/products`);
            setProducts(data);
        } catch (error) {
            console.error(error);
            toast.error("Failed to fetch products");
        } finally {
            setLoading(false);
        }
    };

    // Fetch all categories for dropdown
    const fetchCategories = async () => {
        try {
            const { data } = await axios.get(`${BASE_URL}/api/categories`);
            setCategories(data);
        } catch (error) {
            console.error(error);
            toast.error("Failed to fetch categories");
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setFormData({ ...formData, [name]: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    // Add or update product
    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, price, description, category } = formData;
        if (!name || !price || !description || !category)
            return toast.error("All fields are required");

        try {
            setSaving(true);
            const data = new FormData();
            Object.keys(formData).forEach((key) => {
                if (formData[key]) data.append(key, formData[key]);
            });

            if (editId) {
                await axios.put(`${BASE_URL}/api/products/${editId}`, data);
                toast.success("Product updated successfully");
            } else {
                await axios.post(`${BASE_URL}/api/products`, data);
                toast.success("Product added successfully");
            }

            setFormData({ name: "", price: "", description: "", category: "", stock: "", image: null });
            setEditId(null);
            fetchProducts();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to save product");
        } finally {
            setSaving(false);
        }
    };

    // Edit product
    const handleEdit = (product) => {
        setFormData({
            name: product.name,
            price: product.price,
            description: product.description,
            category: product.category._id,
            stock: product.stock,
            image: null,
        });
        setEditId(product._id);
    };

    // Delete product
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;
        try {
            await axios.delete(`${BASE_URL}/api/products/${id}`);
            toast.success("Product deleted successfully");
            fetchProducts();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete product");
        }
    };

    return (
        <AdminLayout>
            <Toaster />
            <div className="p-6">
                <h1 className="text-3xl font-bold mb-6">Manage Products</h1>

                {/* Add/Edit Form */}
                <div className="card bg-base-100 shadow p-6 mb-6">
                    <h2 className="text-xl font-semibold mb-4">{editId ? "Edit Product" : "Add Product"}</h2>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Product Name"
                            className="input input-bordered w-full"
                        />
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="Price"
                            className="input input-bordered w-full"
                        />
                        <input
                            type="number"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                            placeholder="Stock"
                            className="input input-bordered w-full"
                        />
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="select select-bordered w-full"
                        >
                            <option value="">Select Category</option>
                            {categories.map((cat) => (
                                <option key={cat._id} value={cat._id}>{cat.name}</option>
                            ))}
                        </select>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Description"
                            className="textarea textarea-bordered w-full md:col-span-2"
                        />
                        <input
                            type="file"
                            name="image"
                            onChange={handleChange}
                            className="file-input file-input-bordered w-full md:col-span-2"
                        />
                        <div className="md:col-span-2 flex gap-3">
                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                {saving ? "Saving..." : editId ? "Update" : "Add"}
                            </button>
                            {editId && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditId(null);
                                        setFormData({ name: "", price: "", description: "", category: "", stock: "", image: null });
                                    }}
                                    className="btn btn-ghost"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Products List */}
                {loading ? (
                    <div className="flex justify-center py-10">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="table w-full border">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Category</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="text-center py-4">No products found</td>
                                    </tr>
                                ) : (
                                    products.map((prod) => (
                                        <tr key={prod._id}>
                                            <td>
                                                {prod.image ? (
                                                    <img src={prod.image} alt={prod.name} className="w-16 h-16 object-cover rounded" />
                                                ) : (
                                                    "-"
                                                )}
                                            </td>
                                            <td>{prod.name}</td>
                                            <td>${prod.price}</td>
                                            <td>{prod.stock}</td>
                                            <td>{prod.category?.name}</td>
                                            <td className="space-x-2">
                                                <button onClick={() => handleEdit(prod)} className="btn btn-sm btn-info">Edit</button>
                                                <button onClick={() => handleDelete(prod._id)} className="btn btn-sm btn-error">Delete</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminProducts;
