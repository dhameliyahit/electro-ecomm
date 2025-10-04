// src/components/Products.jsx
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../../context/CartContext";
import toast, { Toaster } from "react-hot-toast";
import Layout from "../layout/Layout";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const Products = () => {
    const [products, setProducts] = useState([]);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get(`${BASE_URL}/api/products`);
                setProducts(data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchProducts();
    }, []);

    return (
        <Layout>
            <div className="p-6">
                <Toaster />
                <h1 className="text-3xl font-bold mb-6">Products</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div key={product._id} className="card bg-base-100 shadow hover:shadow-lg transition p-4">
                            {product.image && (
                                <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded mb-3" />
                            )}
                            <h2 className="text-lg font-semibold">{product.name}</h2>
                            <p className="text-sm text-gray-500">{product.category?.name}</p>
                            <p className="font-bold text-primary mt-1">${product.price}</p>
                            <button
                                onClick={() => {
                                    addToCart(product);
                                    toast.success(`${product.name} added to cart`);
                                }}
                                className="btn btn-primary mt-3 w-full"
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Products;
