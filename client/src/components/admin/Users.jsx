// src/components/admin/Users.jsx
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import AdminLayout from "./AdminLayout";
import { AuthContext } from "../../context/AuthContext";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const Users = () => {
    const { token } = useContext(AuthContext);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editUser, setEditUser] = useState(null); // For modal edit

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(`${BASE_URL}/api/users`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setUsers(data);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            await axios.delete(`${BASE_URL}/api/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setUsers(users.filter((user) => user._id !== id));
        } catch (err) {
            alert(err.response?.data?.message || "Failed to delete user");
        }
    };

    const handleEdit = (user) => {
        setEditUser(user);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.put(`${BASE_URL}/api/users/${editUser._id}`, editUser, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setUsers(users.map((u) => (u._id === data._id ? data : u)));
            setEditUser(null);
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update user");
        }
    };

    const handleChange = (e) => {
        setEditUser({ ...editUser, [e.target.name]: e.target.value });
    };

    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold mb-4">Manage Users</h1>

            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p className="text-red-500">{error}</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Address</th>
                                <th>Role</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user._id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.phone || "-"}</td>
                                    <td>{user.address || "-"}</td>
                                    <td>{user.role}</td>
                                    <td className="space-x-2">
                                        <button
                                            className="btn btn-sm btn-warning"
                                            onClick={() => handleEdit(user)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn btn-sm btn-error"
                                            onClick={() => handleDelete(user._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Edit Modal */}
            {editUser && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-full max-w-md">
                        <h2 className="text-xl font-bold mb-4">Edit User</h2>
                        <form onSubmit={handleUpdate} className="space-y-3">
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                value={editUser.name}
                                onChange={handleChange}
                                className="input input-bordered w-full"
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={editUser.email}
                                onChange={handleChange}
                                className="input input-bordered w-full"
                                required
                            />
                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone"
                                value={editUser.phone || ""}
                                onChange={handleChange}
                                className="input input-bordered w-full"
                            />
                            <input
                                type="text"
                                name="address"
                                placeholder="Address"
                                value={editUser.address || ""}
                                onChange={handleChange}
                                className="input input-bordered w-full"
                            />
                            <select
                                name="role"
                                value={editUser.role}
                                onChange={handleChange}
                                className="select select-bordered w-full"
                            >
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                            <div className="flex justify-end space-x-2 mt-3">
                                <button
                                    type="button"
                                    onClick={() => setEditUser(null)}
                                    className="btn btn-sm btn-outline"
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-sm btn-primary">
                                    Update
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default Users;
