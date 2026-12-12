import { useEffect, useState } from "react";
import API from "../Service/Api";
import "./CSS/ProductManagement.css";

export default function ProductManagement() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [editProduct, setEditProduct] = useState(null);

    const [formData, setFormData] = useState({
        productname: "",
        description: "",
        price: "",
        quantity: "",
        image: ""
    });

// Get All Products
const getProducts = async () => {

    try {
        setLoading(true);
        setError("");

        const response = await API.get("/product/all");

       console.log("FULL PRODUCT DATA:", JSON.stringify(response.data, null, 2));

        response.data.forEach((product, index) => {
            console.log(`Product ${index + 1}:`, {
                productid: product.productid,
                farmerid: product.farmer?.farmerid,
                farmer: product.farmer
            });
        });

        setProducts(response.data);

    } catch (error) {
        console.error("Product Fetch Error:", error);
        setError("Unable to load products.");
    } finally {
        setLoading(false);
    }
};

useEffect(() => {
    getProducts();
}, []);


    // Edit Product
    const handleEdit = (product) => {

        setEditProduct(product);

        setFormData({
            productname: product.productname || "",
            description: product.description || "",
            price: product.price || "",
            quantity: product.quantity || "",
            image: product.image || ""
        });
    };

    // Handle Input
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Get Farmer ID
    const getFarmerId = (product) => {

        return product.farmerid ??
            product.farmerId ??
            product.farmer?.farmerid ??
            product.farmer?.farmerId ??
            product.farmer?.id;
    };

// Update Product
const handleUpdate = async (e) => {

    e.preventDefault();

    const productId = editProduct.productid;

    if (!productId) {
        alert("Product ID is missing!");
        return;
    }

    try {

        await API.put(
            `/product/admin/update/${productId}`,
            {
                ...editProduct,
                ...formData,
                price: Number(formData.price)
            }
        );

        alert("Product updated successfully!");

        setEditProduct(null);
        getProducts();

    } catch (error) {

        console.error("Product Update Error:", error);
        alert(error.response?.data || "Unable to update product!");

    }
};

    // Delete Product
    const handleDelete = async (product) => {

        const productId = product.productid ??
            product.productId ??
            product.id;

        const farmerId = getFarmerId(product);

        if (!productId || !farmerId) {
            alert("Product ID or Farmer ID is missing!");
            return;
        }

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {

          await API.delete(
           `/product/admin/delete/${productId}`
       );

            alert("Product deleted successfully!");

            getProducts();

        } catch (error) {
            console.error("Product Delete Error:", error);
            alert("Unable to delete product!");
        }
    };

    return (
        <section className="product-management">

            <div className="product-management-heading">
                <h1>Product Management</h1>
                <p>View and manage all available products</p>
            </div>

            <div className="product-management-container">

                <div className="product-management-top">
                    <h2>Available Products</h2>
                    <span>Total Products: {products.length}</span>
                </div>

                {loading ? (

                    <p className="product-message">
                        Loading products...
                    </p>

                ) : error ? (

                    <p className="product-error">{error}</p>

                ) : products.length === 0 ? (

                    <p className="product-message">
                        No products found.
                    </p>

                ) : (

                    <div className="product-table-container">

                        <table className="product-table">

                            <thead>
                                <tr>
                                    <th>S.No</th>
                                    <th>Image</th>
                                    <th>Product Name</th>
                                    <th>Description</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {products.map((product, index) => {

                                    const productId = product.productid ??
                                        product.productId ??
                                        product.id;

                                    return (
                                        <tr key={productId ?? index}>

                                            <td>{index + 1}</td>

                                            <td>
                                                <img
                                                    src={product.image}
                                                    alt={product.productname}
                                                    className="admin-product-image"
                                                />
                                            </td>

                                            <td>{product.productname}</td>

                                            <td>{product.description}</td>

                                            <td>₹{product.price}</td>

                                            <td>{product.quantity}</td>

                                            <td className="product-actions">

                                                <button
                                                    className="product-edit-btn"
                                                    onClick={() => handleEdit(product)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="product-delete-btn"
                                                    onClick={() => handleDelete(product)}
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>
                                    );
                                })}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

            {editProduct && (

                <div className="product-edit-overlay">

                    <div className="product-edit-form">

                        <h2>Edit Product</h2>

                        <form onSubmit={handleUpdate}>

                            <label>Product Name</label>
                            <input
                                type="text"
                                name="productname"
                                value={formData.productname}
                                onChange={handleChange}
                                required
                            />

                            <label>Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />

                            <label>Price</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                min="0"
                                required
                            />

                            <label>Quantity</label>
                            <input
                                type="text"
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                            />

                            <label>Image URL</label>
                            <input
                                type="text"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                            />

                            <div className="product-form-buttons">

                                <button
                                    type="submit"
                                    className="product-save-btn"
                                >
                                    Update Product
                                </button>

                                <button
                                    type="button"
                                    className="product-cancel-btn"
                                    onClick={() => setEditProduct(null)}
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </section>
    );
}
