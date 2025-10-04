import React, { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // Initialize cart as an empty array
    const [cart, setCart] = useState([]);

    // Total price
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

    // Total cart count (sum of quantities)
    const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

    // Add item to cart
    const addToCart = (product) => {
        const existing = cart.find((item) => item._id === product._id);
        if (existing) {
            setCart(
                cart.map((item) =>
                    item._id === product._id ? { ...item, qty: item.qty + 1 } : item
                )
            );
        } else {
            setCart([...cart, { ...product, qty: 1 }]);
        }
    };

    // Remove item
    const removeFromCart = (id) => {
        setCart(cart.filter((item) => item._id !== id));
    };

    // Increment quantity
    const incrementQty = (id) => {
        setCart(
            cart.map((item) =>
                item._id === id ? { ...item, qty: item.qty + 1 } : item
            )
        );
    };

    // Decrement quantity
    const decrementQty = (id) => {
        setCart(
            cart.map((item) =>
                item._id === id ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 } : item
            )
        );
    };

    // Clear cart
    const clearCart = () => setCart([]);

    return (
        <CartContext.Provider
            value={{
                cart,
                cartCount,        // <-- add cartCount here
                addToCart,
                removeFromCart,
                clearCart,
                totalPrice,
                incrementQty,
                decrementQty,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
