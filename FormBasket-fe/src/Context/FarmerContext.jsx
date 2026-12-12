import { createContext, useState } from "react";
import API from "../Service/Api";

export const FarmerContext = createContext();

export default function FarmerProvider({ children }) {

    const [farmers, setFarmers] = useState([]);

    const [farmer, setFarmer] = useState(
        JSON.parse(localStorage.getItem("farmer")) || null
    );

    const [error, setError] = useState("");

    // Get All Farmers
    const getFarmers = async () => {

        try {

            let response = await API.get("/farmer/getall");

            setFarmers(response.data);
            setError("");

        } catch (error) {

            console.log(error);

            setError("Unable to load farmers. Please try again.");
        }
    };

    // Add Farmer
    const addFarmer = async (farmerData) => {

        try {

            let response = await API.post("/farmer/save", farmerData);

            setError("");

            await getFarmers();

            return response.data;

        } catch (error) {

            console.log(error);

            if (error.response && error.response.status === 409) {

                setError("Email already exists");

            } else {

                setError("Unable to register farmer. Please try again.");
            }

            return null;
        }
    };

    // Farmer Login with JWT Token
    const loginFarmer = async (loginData) => {

        try {

            let response = await API.post("/farmer/login", loginData);

            console.log("LOGIN SUCCESS:", response.data);

            const farmerData = response.data;

            // Save Farmer Details
            setFarmer(farmerData);

            localStorage.setItem(
                "farmer",
                JSON.stringify(farmerData)
            );

            // Save JWT Token
            if (farmerData.token) {

                localStorage.setItem(
                    "token",
                    farmerData.token
                );

            }

            setError("");

            return farmerData;

        } catch (error) {

            console.log("LOGIN ERROR:", error);
            console.log("ERROR RESPONSE:", error.response);

            if (error.response && error.response.status === 401) {

                setError("Invalid email or password");

            } else {

                setError("Unable to login. Please try again.");
            }

            return null;
        }
    };

    // Farmer Logout
    const logoutFarmer = () => {

        setFarmer(null);

        localStorage.removeItem("farmer");

        localStorage.removeItem("token");

        setError("");
    };

    return (

        <FarmerContext.Provider
            value={{
                farmers,
                farmer,
                error,
                getFarmers,
                addFarmer,
                loginFarmer,
                logoutFarmer
            }}
        >

            {children}

        </FarmerContext.Provider>
    );
}