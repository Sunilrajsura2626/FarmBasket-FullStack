import { useContext } from "react";
import { CategoryContext } from "../Context/CategoryContext";

export default function useCategory() {
    const context = useContext(CategoryContext);

    if (!context) {
        throw new Error("Category services are temporarily unavailable. Please try again later.");
    }

    return context;
}