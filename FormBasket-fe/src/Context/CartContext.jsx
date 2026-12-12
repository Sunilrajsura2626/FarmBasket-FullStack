import { createContext, useState } from "react";


export const CartContext = createContext();

export default function CartProvider({ children }) {

    const [cartItems, setCartItems] = useState([]);

    // Add Product to Cart
    const addToCart = (product) => {

        let existingProduct = cartItems.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {

            setCartItems(
                cartItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );

        }
        else {

            setCartItems([
                ...cartItems,
                { ...product, quantity: 1 }
            ]);

        }
    };

    // Remove Product
    const removeFromCart = (id) => {

        setCartItems(
            cartItems.filter((item) => item.id !== id)
        );

    };

    // Increase Quantity
    const increaseQuantity = (id) => {

        setCartItems(
            cartItems.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );

    };

    // Decrease Quantity
    const decreaseQuantity = (id) => {

        setCartItems(
            cartItems.map((item) =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );

    };

    // Calculate Total Amount
    let totalAmount = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                totalAmount
            }}
        >
            {children}
        </CartContext.Provider>
    );
}