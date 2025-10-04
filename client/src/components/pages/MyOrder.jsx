import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext"; // assuming you store token here
import Layout from "../layout/Layout";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const MyOrder = () => {
    const { token } = useContext(AuthContext); // get user token
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await axios.get(`${BASE_URL}/api/orders/my-orders`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setOrders(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setError("Failed to fetch orders");
                setLoading(false);
            }
        };

        fetchOrders();
    }, [token]);

    if (loading) return <p>Loading orders...</p>;
    if (error) return <p>{error}</p>;
    if (orders.length === 0) return <p>No orders found.</p>;

    return (
        <Layout>
            <div className="p-4">
                <h2 className="text-xl font-bold mb-4">My Orders</h2>
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order._id} className="border p-4 rounded shadow">
                            <p><strong>Order ID:</strong> {order._id}</p>
                            <p><strong>Total Amount:</strong> ₹{order.totalAmount}</p>
                            <p><strong>Status:</strong> {order.status}</p>
                            <p><strong>Products:</strong></p>
                            <ul className="ml-4 list-disc">
                                {order.products.map((item) => (
                                    <li key={item._id}>
                                        {item.name} x {item.quantity} = ₹{item.price * item.quantity}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default MyOrder;
