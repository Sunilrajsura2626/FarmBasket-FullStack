import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Categories from "./Pages/Categories";
import Products from "./Pages/Products";
import ProductDetails from "./Pages/ProductDetails";

import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import AdminLogin from "./Pages/AdminLogin";

import FarmerRegister from "./Pages/FarmerRegister";
import FarmerLogin from "./Pages/FarmerLogin";
import FarmerDashboard from "./Pages/FarmerDashboard";
import FarmerAddProduct from "./Pages/FarmerAddProduct";
import FarmerOrders from "./Pages/FarmerOrders";

import Cart from "./Pages/Cart";
import PlaceOrder from "./Pages/PlaceOrder";
import MyOrders from "./Pages/MyOrders";

import Profile from "./Pages/Profile";

import AdminDashboard from "./Pages/AdminDashboard";
import UserManagement from "./Pages/UserManagement";
import FarmerManagement from "./Pages/FarmerManagement";
import ProductManagement from "./Pages/ProductManagement";
import CategoryManagement from "./Pages/CategoryManagement";
import OrderManagement from "./Pages/OrderManagement";

import Footer from "./Components/Footer";

export default function App() {

    return (
        <>
            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetails />} />

                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/admin-login" element={<AdminLogin />} />

                <Route path="/farmer-register" element={<FarmerRegister />} />
                <Route path="/farmer-login" element={<FarmerLogin />} />
                <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
                <Route path="/farmer-add-product" element={<FarmerAddProduct />} />
                <Route path="/farmer-orders" element={<FarmerOrders />} />

                <Route path="/cart" element={<Cart />} />
                <Route path="/place-order" element={<PlaceOrder />} />
                <Route path="/my-orders" element={<MyOrders />} />

                <Route path="/profile" element={<Profile />} />

                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin-dashboard" element={<AdminDashboard />} />

                <Route path="/user-management" element={<UserManagement />} />
                <Route path="/farmer-management" element={<FarmerManagement />} />
                <Route path="/product-management" element={<ProductManagement />} />
                <Route path="/category-management" element={<CategoryManagement />} />
                <Route path="/order-management" element={<OrderManagement />} />

            </Routes>

            <Footer />
        </>
    );
}