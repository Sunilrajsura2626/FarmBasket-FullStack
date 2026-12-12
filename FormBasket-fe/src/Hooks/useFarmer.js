import { useContext } from "react";
import { FarmerContext } from "../Context/FarmerContext";

export default function useFarmer() {

    const context = useContext(FarmerContext);

    if (!context) {
        throw new Error("Farmer services are temporarily unavailable. Please try again later.");
    }

    return context;
}