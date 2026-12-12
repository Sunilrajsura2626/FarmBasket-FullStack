import { useContext } from "react";
import { ProductContext } from "../Context/ProductContext";

export default function useProducts() {
    const context = useContext(ProductContext);

    if (!context) {
        throw new Error("Product services are temporarily unavailable. Please try again later.");
    }

    return context;
}