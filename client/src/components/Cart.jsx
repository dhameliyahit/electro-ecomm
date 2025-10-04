import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "./layout/Layout";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const Cart = () => {
    const { cart, totalPrice, clearCart, incrementQty, decrementQty, removeFromCart } =
        useContext(CartContext);
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null); // user profile state
    const navigate = useNavigate();

    // Fetch user profile
    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!token) return;

                const { data } = await axios.get(`${BASE_URL}/api/users/profile`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                console.log(data)
                setUser(data.user); // assuming API returns { user: {...} }
            } catch (err) {
                console.error("Error fetching profile:", err);
            }
        };

        fetchUserProfile();
    }, []);

    const handlePayment = async () => {
        if (cart.length === 0) {
            toast.error("Cart is empty");
            return;
        }

        const token = localStorage.getItem("token");
        if (!token) {
            toast.error("Please login to continue");
            navigate("/login");
            return;
        }

        try {
            setLoading(true);

            // 1️⃣ Create order in backend
            const { data } = await axios.post(
                `${BASE_URL}/api/orders/create`,
                { products: cart },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (!data || !data.razorpayOrderId || !data._id || !data.totalAmount) {
                toast.error("Order creation failed. Please try again.");
                setLoading(false);
                return;
            }

            if (!window.Razorpay) {
                toast.error("Razorpay not loaded. Please refresh the page.");
                setLoading(false);
                return;
            }

            const options = {
                key: "rzp_test_RP4A8xS0GqnDod",
                amount: data.totalAmount * 100, // in paise
                currency: "INR",
                name: "ElectroShop",
                description: "Order Payment",
                order_id: data.razorpayOrderId, // MUST be valid
                handler: async function (response) {
                    try {
                        await axios.post(
                            `${BASE_URL}/api/orders/confirm`,
                            { paymentDetails: response, orderId: data._id },
                            { headers: { Authorization: `Bearer ${token}` } }
                        );

                        toast.success("Payment Successful! Order Placed.");
                        clearCart();
                        navigate("/orders");
                    } catch (err) {
                        console.error("Order confirmation error:", err);
                        toast.error(
                            err.response?.data?.message || "Order confirmation failed after payment."
                        );
                    } finally {
                        setLoading(false);
                    }
                },
                prefill: {
                    name: user?.name || "",
                    email: user?.email || "",
                    contact: user?.phone || "",
                },
                theme: { color: "#2563eb" },
                modal: {
                    ondismiss: function () {
                        toast.error("Payment cancelled. Order not placed.");
                        setLoading(false);
                    },
                },
            };

            const rzp = new window.Razorpay(options);

            rzp.on("payment.failed", function (response) {
                console.error("Payment failed:", response);
                toast.error(`Payment failed: ${response.error.description}`);
                setLoading(false);
            });

            rzp.open();
        } catch (err) {
            console.error("Payment initiation error:", err);
            toast.error(err.response?.data?.message || err.message || "Payment initiation failed");
            setLoading(false);
        }
    };


    return (
        <Layout>
            <div className="p-6 max-w-4xl mx-auto">
                <Toaster position="top-center" />
                <h1 className="text-3xl font-bold mb-6">My Cart</h1>

                {cart.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-lg text-gray-600 mb-4">Your cart is empty.</p>
                        <button onClick={() => navigate("/products")} className="btn btn-primary">
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="table w-full border">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Qty</th>
                                    <th>Total</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map((item) => (
                                    <tr key={item._id}>
                                        <td className="flex items-center gap-2">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-16 h-16 object-cover rounded"
                                            />
                                            <span>{item.name}</span>
                                        </td>
                                        <td>₹{item.price}</td>
                                        <td className="flex items-center space-x-2">
                                            <button onClick={() => decrementQty(item._id)} className="btn btn-xs btn-ghost">
                                                -
                                            </button>
                                            <span>{item.qty}</span>
                                            <button onClick={() => incrementQty(item._id)} className="btn btn-xs btn-ghost">
                                                +
                                            </button>
                                        </td>
                                        <td>₹{item.price * item.qty}</td>
                                        <td>
                                            <button onClick={() => removeFromCart(item._id)} className="btn btn-xs btn-error">
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="mt-6 flex justify-between items-center">
                            <h2 className="text-xl font-semibold">Total: ₹{totalPrice}</h2>
                            <button className="btn btn-primary" onClick={handlePayment} disabled={loading}>
                                {loading ? "Processing..." : "Checkout & Pay"}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Cart;
