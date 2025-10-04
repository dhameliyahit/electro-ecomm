// src/components/admin/Orders.jsx
import React, { useEffect, useState, useContext } from "react";
import AdminLayout from "./AdminLayout";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { AuthContext } from "../../context/AuthContext.jsx";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const Orders = () => {
    const { token } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    // Fetch all orders (admin)
    const fetchOrders = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(`${BASE_URL}/api/orders`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setOrders(data);
        } catch (error) {
            console.error(error);
            toast.error("Failed to fetch orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Update order status - FIXED VERSION
    const handleStatusChange = async (orderId, newStatus) => {
        try {
            setUpdating(true);

            // Make API call first (no optimistic update)
            await axios.put(
                `${BASE_URL}/api/orders/${orderId}/status`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // Update state after successful API call
            setOrders(prev => prev.map(o =>
                o._id === orderId ? { ...o, status: newStatus } : o
            ));

            // Show success toast
            toast.success(`Order status updated to ${newStatus}`);
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Failed to update status");
        } finally {
            setUpdating(false);
        }
    };

    // Delete order
    const handleDelete = async (orderId) => {
        if (!window.confirm("Are you sure you want to delete this order?")) return;
        try {
            await axios.delete(`${BASE_URL}/api/orders/${orderId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Order deleted successfully");
            fetchOrders();
        } catch (error) {
            console.error(error);
            toast.error("Failed to delete order");
        }
    };

    return (
        <AdminLayout>
            <Toaster position="top-right" />
            <div className="p-6">
                <h1 className="text-3xl font-bold mb-6">All Orders</h1>

                {loading ? (
                    <div className="flex justify-center py-10">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                ) : orders.length === 0 ? (
                    <p className="text-center text-gray-500">No orders found</p>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {orders.map((order) => (
                            <div
                                key={order._id}
                                className="card bg-base-100 shadow-lg border border-base-300 p-4 flex flex-col justify-between"
                            >
                                <div className="space-y-2">
                                    <h2 className="text-lg font-bold">
                                        Order #{order._id.slice(-6)}
                                    </h2>
                                    <p>
                                        <span className="font-semibold">User:</span> {order.user.name} ({order.user.email})
                                    </p>
                                    <p>
                                        <span className="font-semibold">Total:</span> ${order.totalAmount.toFixed(2)}
                                    </p>
                                    <div>
                                        <span className="font-semibold">Products:</span>
                                        <ul className="list-disc list-inside">
                                            {order.products.map((p) => (
                                                <li key={p.product._id}>
                                                    {p.product.name} x {p.quantity} (${p.product.price})
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold">Status:</span>
                                        <select
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                            className="select select-bordered select-sm w-full max-w-xs"
                                            disabled={updating}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="processing">Processing</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleDelete(order._id)}
                                    className="btn btn-error btn-sm mt-4"
                                >
                                    Delete Order
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default Orders;