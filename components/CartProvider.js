'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                setCart(JSON.parse(savedCart));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, color, quantity = 1) => {
        const existingItem = cart.find(item => item.product._id === product._id && item.color?.name === color?.name);

        if (existingItem) {
            setCart(cart.map(item =>
                (item.product._id === product._id && item.color?.name === color?.name)
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            ));
        } else {
            setCart([...cart, { product, color, quantity }]);
        }
        setIsOpen(true);
    };

    const removeFromCart = (productId, colorName) => {
        setCart(cart.filter(item => !(item.product._id === productId && item.color?.name === colorName)));
    };

    const clearCart = () => setCart([]);

    const cartTotal = cart.reduce((total, item) => {
        const price = item.product.price + (item.color?.priceAdjustment || 0);
        return total + (price * item.quantity);
    }, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, isOpen, setIsOpen, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
