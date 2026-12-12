import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

export default function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("Authentication service is temporarily unavailable. Please try again later.");
    }

    return context;
}