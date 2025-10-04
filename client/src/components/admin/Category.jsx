// src/components/admin/Category.jsx
import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const Category = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState("");
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);

    // Fetch all categories
    const fetchCategories = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(`${BASE_URL}/api/categories`);
            setCategories(data);
        } catch (error) {
            console.error(error);
            toast.error("Failed to fetch categories");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // Add or Update category
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim()) return toast.error("Category name is required");

        try {
            setSaving(true);
            if (editId) {
                await axios.put(`${BASE_URL}/api/categories/${editId}`, { name });
                toast.success("Category updated successfully");
            } else {
                await axios.post(`${BASE_URL}/api/categories`, { name });
                toast.success("Category added successfully");
            }
            setName("");
            setEditId(null);
            fetchCategories();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to save category");
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (category) => {
        setName(category.name);
        setEditId(category._id);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this category?")) return;
        try {
            await axios.delete(`${BASE_URL}/api/categories/${id}`);
            toast.success("Category deleted successfully");
            fetchCategories();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete category");
        }
    };

    return (
        <AdminLayout>
            <Toaster />
            <div className="p-6 space-y-6">
                <h1 className="text-3xl font-bold text-gray-700 dark:text-gray-200 mb-4">
                    Category Management
                </h1>

                {/* Add / Edit Form */}
                <div className="card bg-base-100 dark:bg-gray-800 shadow-lg border border-base-300 p-6 hover:shadow-xl transition duration-300">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-200">
                        {editId ? "Edit Category" : "Add New Category"}
                    </h2>
                    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3">
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Category Name"
                            className="input input-bordered w-full dark:bg-gray-700 dark:text-gray-200"
                        />
                        <button type="submit" className="btn btn-primary" disabled={saving}>
                            {saving ? "Saving..." : editId ? "Update" : "Add"}
                        </button>
                        {editId && (
                            <button
                                type="button"
                                onClick={() => { setEditId(null); setName(""); }}
                                className="btn btn-ghost"
                            >
                                Cancel
                            </button>
                        )}
                    </form>
                </div>

                {/* Category List */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <span className="loading loading-spinner loading-xl text-primary"></span>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="table w-full border rounded-lg shadow-md">
                            <thead className="bg-gray-100 dark:bg-gray-700">
                                <tr>
                                    <th className="text-left px-4 py-2">Category Name</th>
                                    <th className="text-left px-4 py-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories.length === 0 ? (
                                    <tr>
                                        <td colSpan={2} className="text-center py-4 text-gray-500">
                                            No categories found
                                        </td>
                                    </tr>
                                ) : (
                                    categories.map((cat) => (
                                        <tr
                                            key={cat._id}
                                            className="hover:bg-gray-50 dark:hover:bg-gray-700 transition duration-200"
                                        >
                                            <td className="px-4 py-3">{cat.name}</td>
                                            <td className="px-4 py-3 space-x-2">
                                                <button
                                                    onClick={() => handleEdit(cat)}
                                                    className="btn btn-sm btn-info"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(cat._id)}
                                                    className="btn btn-sm btn-error"
                                                >
                                                    Delete
                                                </button>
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

export default Category;
