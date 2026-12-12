import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../Service/Api";
import useProducts from "../Hooks/useProducts";
import { AuthContext } from "../Context/AuthContext";

import "./CSS/ProductDetails.css";

export default function ProductDetails() {

    const navigate = useNavigate();
    const { id } = useParams();

    const { addToCart } = useProducts();
    const { user } = useContext(AuthContext);

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Get Product Details From Backend
    useEffect(() => {

        const fetchProduct = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await API.get(`/product/${id}`);

                console.log("PRODUCT DETAILS:", response.data);

                setProduct(response.data);

            } catch (err) {

                console.error("PRODUCT FETCH ERROR:", err);

                setError("Unable to load product details.");

            } finally {

                setLoading(false);

            }

        };

        fetchProduct();

    }, [id]);

    // Image URL
    const imageUrl = product?.image
        ? product.image.startsWith("http")
            ? product.image
            : `http://localhost:8080${product.image.startsWith("/") ? "" : "/"}${product.image}`
        : "/no-image.png";

    // Add To Cart
    const handleAddToCart = () => {

        // Customer Login Check
        if (!user || user.role !== "CUSTOMER") {

            alert("Please login as a customer to place an order.");

            navigate("/login");

            return;

        }

        if (!user.userid) {

            alert("Customer ID is missing. Please login again.");

            return;

        }

        if (!product) {

            alert("Product details not available.");

            return;

        }

        const productData = {

            productid: product.productid,

            productname: product.productname,

            description: product.description,

            price: product.price,

            quantity: product.quantity,

            image: product.image

        };

        // Add Product To Customer Cart
        addToCart(productData, user.userid);

        // Navigate To Place Order Page
        navigate("/place-order", {

            state: {

                product: productData

            }

        });

    };

    // Loading
    if (loading) {

        return <h2>Loading product details...</h2>;

    }

    // Error
    if (error || !product) {

        return <h2>{error || "Product not found."}</h2>;

    }

    return (

        <>

            <section className="product-details-page">

                <div className="product-details-container">

                    <div className="product-image">

                        <img
                            src={imageUrl}
                            alt={product.productname}
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "/no-image.png";
                            }}
                        />

                    </div>

                    <div className="product-information">

                        <h1>{product.productname}</h1>

                        <p className="product-description">
                            {product.description}
                        </p>

                        <h2>₹{product.price}</h2>

                        <div className="product-meta">

                            <p>
                                <strong>Category:</strong>{" "}
                                {product.category?.categoryname || "Not Available"}
                            </p>

                            <p>
                                <strong>Quantity:</strong>{" "}
                                {product.quantity}
                            </p>

                            <p>
                                <strong>Farmer:</strong>{" "}
                                {product.farmer?.farmername || "Not Available"}
                            </p>

                        </div>

                        <button
                            className="add-cart-btn"
                            onClick={handleAddToCart}
                        >
                            Add to Cart
                        </button>

                    </div>

                </div>

            </section>

        </>

    );

}