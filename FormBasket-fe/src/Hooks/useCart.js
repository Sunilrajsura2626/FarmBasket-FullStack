import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

export default function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("Your shopping cart is currently unavailable. Please refresh the page and try again.");
    }

    return context;
}