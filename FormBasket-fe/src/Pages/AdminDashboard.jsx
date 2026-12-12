import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Service/Api";
import "./CSS/AdminDashboard.css";

export default function AdminDashboard() {

    const navigate = useNavigate();

    const [totalUsers, setTotalUsers] = useState(0);
    const [totalFarmers, setTotalFarmers] = useState(0);
    const [totalProducts, setTotalProducts] = useState(0);
    const [totalOrders, setTotalOrders] = useState(0);

    useEffect(() => {
        getDashboardData();
    }, []);

    const getDashboardData = async () => {
        try {
            const userResponse = await API.get("/user/getall");
            const farmerResponse = await API.get("/farmer/getall");
            const productResponse = await API.get("/product/all");
            const orderResponse = await API.get("/order/all");

            const customers = userResponse.data.filter(
                user => user.role === "CUSTOMER"
            );

            setTotalUsers(customers.length);
            setTotalFarmers(farmerResponse.data.length);
            setTotalProducts(productResponse.data.length);
            setTotalOrders(orderResponse.data.length);

        } catch (error) {
            console.error("Dashboard data error:", error);
        }
    };

    return (
        <section className="admin-dashboard">

            <div className="admin-heading">
                <h1>Admin Dashboard</h1>
                <p>Welcome to FarmBasket Admin Panel</p>
            </div>

            <div className="admin-cards">

                <div className="admin-card">
                    <h3>Total Users</h3>
                    <h2>{totalUsers}</h2>
                    <p>Registered Customers</p>
                </div>

                <div className="admin-card">
                    <h3>Total Farmers</h3>
                    <h2>{totalFarmers}</h2>
                    <p>Registered Farmers</p>
                </div>

                <div className="admin-card">
                    <h3>Total Products</h3>
                    <h2>{totalProducts}</h2>
                    <p>Available Products</p>
                </div>

                <div className="admin-card">
                    <h3>Total Orders</h3>
                    <h2>{totalOrders}</h2>
                    <p>Customer Orders</p>
                </div>

            </div>

            <div className="admin-management">

                <h2>Management Section</h2>

                <div className="management-container">

                    <div className="management-card">
                        <h3>User Management</h3>
                        <p>View and manage registered users.</p>

                        <button onClick={() => navigate("/user-management")}>
                            Manage Users
                        </button>
                    </div>

                    <div className="management-card">
                        <h3>Farmer Management</h3>
                        <p>View and manage registered farmers.</p>

                        <button onClick={() => navigate("/farmer-management")}>
                            Manage Farmers
                        </button>
                    </div>

                    <div className="management-card">
                        <h3>Product Management</h3>
                        <p>Add, update and delete products.</p>

                        <button onClick={() => navigate("/product-management")}>
                            Manage Products
                        </button>
                    </div>

                    <div className="management-card">
                        <h3>Category Management</h3>
                        <p>Manage product categories.</p>

                        <button onClick={() => navigate("/category-management")}>
                            Manage Categories
                        </button>
                    </div>

                    <div className="management-card">
                        <h3>Order Management</h3>
                        <p>View and manage customer orders.</p>

                        <button onClick={() => navigate("/order-management")}>
                            Manage Orders
                        </button>
                    </div>

                </div>

            </div>

        </section>
    );
}
