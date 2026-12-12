import { createContext, useState } from "react";
import API from "../Service/Api";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    );

    const [error, setError] = useState("");

    // User Signup
    const signup = async (userData) => {

        try {

            const response = await API.post("/user/signup", userData);

            setError("");

            return response.data;

        }
        catch (error) {

            console.log("Signup Error:", error);

            if (error.response) {

                if (error.response.status === 409) {
                    setError("Email already registered");
                }
                else {
                    setError(error.response.data || "Unable to create account");
                }

            }
            else {
                setError("Backend server connection failed");
            }

            return null;
        }
    };

    // User Login
    const login = async (loginData) => {

        try {

            const response = await API.post("/user/login", loginData);

            const userData = response.data;

            // Validate Login Response
            if (!userData.userid || !userData.role || !userData.token) {

                console.error("Invalid Login Response:", userData);

                setError("Invalid login response from server");

                return null;
            }

            // Save User Details
            setUser(userData);

            localStorage.setItem(
                "user",
                JSON.stringify(userData)
            );

            // Save JWT Token
            localStorage.setItem(
                "token",
                userData.token
            );

            setError("");

            return userData;

        }
        catch (error) {

            console.log("Login Error:", error);

            if (error.response) {

                if (error.response.status === 401) {
                    setError("Invalid email or password");
                }
                else {
                    setError(error.response.data || "Login failed");
                }

            }
            else {
                setError("Backend server connection failed");
            }

            return null;
        }
    };

    // User Logout
    const logout = () => {

        setUser(null);

        localStorage.removeItem("user");
        localStorage.removeItem("token");

        setError("");

        return true;
    };

    // Login Status
    const isLoggedIn = user !== null;

    return (

        <AuthContext.Provider
            value={{
                user,
                setUser,
                error,
                signup,
                login,
                logout,
                isLoggedIn
            }}
        >

            {children}

        </AuthContext.Provider>

    );
}