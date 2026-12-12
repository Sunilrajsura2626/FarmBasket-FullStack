import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import useFarmer from "../Hooks/useFarmer";
import API from "../Service/Api";

import "./CSS/FarmerDashboard.css";

export default function FarmerDashboard() {

    const { farmer, logoutFarmer } = useFarmer();

    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const [editProduct, setEditProduct] = useState(null);

    const [editForm, setEditForm] = useState({
        productname: "",
        description: "",
        price: "",
        quantity: ""
    });

    // Farmer Login Check
    useEffect(() => {

        if (!farmer) {
            navigate("/farmer-login");
        }

    }, [farmer, navigate]);

    // Fetch Farmer Products
    const fetchMyProducts = async () => {

        if (!farmer?.farmerid) return;

        try {

            setLoading(true);

            const response = await API.get(
                `/product/farmer/${farmer.farmerid}`
            );

            setProducts(response.data);

            console.log("MY PRODUCTS:", response.data);

        } catch (error) {

            console.error("FETCH PRODUCTS ERROR:", error);

            alert("Unable to load your products.");

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchMyProducts();

    }, [farmer?.farmerid]);

    // Logout
    const handleLogout = () => {

        logoutFarmer();

        alert("Logged out successfully!");

        navigate("/farmer-login");

    };

    // Open Edit Form
    const handleEdit = (product) => {

        setEditProduct(product);

        setEditForm({

            productname: product.productname || "",

            description: product.description || "",

            price: product.price || "",

            quantity: product.quantity || ""

        });

    };

    // Handle Edit Input
    const handleEditChange = (e) => {

        const { name, value } = e.target;

        setEditForm({

            ...editForm,

            [name]: value

        });

    };

    // Update Product
    const handleUpdate = async (e) => {

        e.preventDefault();

        try {

            const productData = {

                productname: editForm.productname,

                description: editForm.description,

                price: Number(editForm.price),

                quantity: editForm.quantity

            };

            await API.put(
                `/product/update/${editProduct.productid}/${farmer.farmerid}`,
                productData
            );

            alert("Product updated successfully!");

            setEditProduct(null);

            fetchMyProducts();

        } catch (error) {

            console.error("UPDATE PRODUCT ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Unable to update product."
            );

        }

    };

    // Delete Product
    const handleDelete = async (productId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {

            await API.delete(
                `/product/delete/${productId}/${farmer.farmerid}`
            );

            alert("Product deleted successfully!");

            fetchMyProducts();

        } catch (error) {

            console.error("DELETE PRODUCT ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Unable to delete product."
            );

        }

    };

    // Image URL
    const getImageUrl = (image) => {

        if (!image) return "/no-image.png";

        if (image.startsWith("http")) return image;

        return `http://localhost:8080${image.startsWith("/") ? "" : "/"}${image}`;

    };

    if (!farmer) {
        return null;
    }

    return (

        <section className="farmer-dashboard">

            <div className="farmer-dashboard-header">

                <div>

                    <h1>Welcome, {farmer.farmername}!</h1>

                    <p>Welcome to your FarmBasket Dashboard</p>

                </div>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </div>

            {/* Farmer Profile */}

            <div className="farmer-profile-card">

                <h2>Farmer Profile</h2>

                <div className="farmer-details">

                    <p><strong>Farmer Name:</strong> {farmer.farmername}</p>

                    <p><strong>Farm Name:</strong> {farmer.farmname}</p>

                    <p><strong>Email:</strong> {farmer.email}</p>

                    <p><strong>Phone:</strong> {farmer.phone}</p>

                    <p><strong>City:</strong> {farmer.city}</p>

                    <p><strong>Address:</strong> {farmer.address}</p>

                </div>

            </div>

            {/* Dashboard Cards */}

            <div className="farmer-dashboard-cards">

                <div className="dashboard-card">

                    <h2>Add Product</h2>

                    <p>Add your fresh farm products to FarmBasket.</p>

                    <Link to="/farmer-add-product">

                        <button>Add Product</button>

                    </Link>

                </div>

                <div className="dashboard-card">

                    <h2>View Products</h2>

                    <p>Explore available products in FarmBasket.</p>

                    <Link to="/products">

                        <button>View Products</button>

                    </Link>

                </div>

                <div className="dashboard-card">

                    <h2>My Cart</h2>

                    <p>View and manage your shopping cart.</p>

                    <Link to="/cart">

                        <button>Go to Cart</button>

                    </Link>

                </div>

                <div className="dashboard-card">

                    <h2>My Orders</h2>

                    <p>View customer orders and manage delivery status.</p>

                    <Link to="/farmer-orders">

                        <button>View Orders</button>

                    </Link>

                </div>

            </div>

            {/* My Products Section */}

            <div className="my-products-section">

                <h2>My Products</h2>

                <p>View, edit and delete your uploaded products.</p>

                {loading ? (

                    <h3>Loading your products...</h3>

                ) : products.length === 0 ? (

                    <p>You have not added any products yet.</p>

                ) : (

                    <div className="my-products-container">

                        {products.map((product) => (

                            <div className="my-product-card" key={product.productid}>

                                <img
                                    src={getImageUrl(product.image)}
                                    alt={product.productname}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = "/no-image.png";
                                    }}
                                />

                                <h3>{product.productname}</h3>

                                <p>{product.description}</p>

                                <h4>₹{product.price}</h4>

                                <p>
                                    Quantity: {product.quantity}
                                </p>

                                <p>
                                    Category: {product.category?.categoryname || "Not Available"}
                                </p>

                                <div className="my-product-buttons">

                                    <button
                                        onClick={() => handleEdit(product)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(product.productid)}
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

            {/* Edit Product Form */}

            {editProduct && (

                <div className="edit-product-section">

                    <h2>Edit Product</h2>

                    <form onSubmit={handleUpdate}>

                        <label>Product Name</label>

                        <input
                            type="text"
                            name="productname"
                            value={editForm.productname}
                            onChange={handleEditChange}
                            required
                        />

                        <label>Description</label>

                        <textarea
                            name="description"
                            value={editForm.description}
                            onChange={handleEditChange}
                            required
                        />

                        <label>Price</label>

                        <input
                            type="number"
                            name="price"
                            value={editForm.price}
                            onChange={handleEditChange}
                            min="0"
                            required
                        />

                        <label>Quantity</label>

                        <input
                            type="text"
                            name="quantity"
                            value={editForm.quantity}
                            onChange={handleEditChange}
                            required
                        />

                        <button type="submit">
                            Update Product
                        </button>

                        <button
                            type="button"
                            onClick={() => setEditProduct(null)}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            )}

        </section>

    );

}