import { Link, useNavigate } from "react-router-dom";
import useAuth from "../Hooks/useAuth";
import useFarmer from "../Hooks/useFarmer";
import "./CSS/Navbar.css";

export default function Navbar() {

    const navigate = useNavigate();

    const { user, logout } = useAuth();
    const { farmer, logoutFarmer } = useFarmer();

    const isUserLoggedIn = user !== null;
    const isFarmerLoggedIn = farmer !== null;

    const isLoggedIn = isUserLoggedIn || isFarmerLoggedIn;

    const handleLogout = () => {

        if (isFarmerLoggedIn) {
            logoutFarmer();
        }

        if (isUserLoggedIn) {
            logout();
        }

        navigate("/");
    };

    return (
        <>
            <nav className="navbar">

                <div className="logo">
                    <h1>
                        <Link to="/">🌱 FarmBasket</Link>
                    </h1>
                </div>

                <div className="nav-links">

                    <Link to="/">Home</Link>
                    <Link to="/categories">Categories</Link>
                    <Link to="/products">Products</Link>

                </div>

                <div className="nav-buttons">

                    {!isLoggedIn && (
                        <>
                            <Link to="/login">User Login</Link>
                            <Link to="/farmer-login">Farmer Login</Link>
                            <Link to="/admin-login">Admin Login</Link>
                        </>
                    )}

                    {isUserLoggedIn && user.role === "CUSTOMER" && (
                        <>
                            <Link to="/cart">Shopping Cart</Link>
                            <Link to="/my-orders">My Orders</Link>
                        </>
                    )}

                    {isUserLoggedIn && user.role === "ADMIN" && (
                        <Link to="/admin-dashboard">Admin Dashboard</Link>
                    )}

                    {isFarmerLoggedIn && (
                        <Link to="/farmer-dashboard">Farmer Dashboard</Link>
                    )}

                    {isLoggedIn && (
                        <button className="logout-btn" onClick={handleLogout}>
                            Logout
                        </button>
                    )}

                </div>

            </nav>
        </>
    );
}