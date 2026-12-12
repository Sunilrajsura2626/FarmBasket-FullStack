import { Link, useNavigate } from "react-router-dom";

import useProducts from "../Hooks/useProducts";
import useAuth from "../Hooks/useAuth";

import "./CSS/ProductCard.css";

export default function ProductCard(props) {

    const { addToCart } = useProducts();

    const { user } = useAuth();

    const navigate = useNavigate();

    // Get Product ID
    const productId =
        props.id ??
        props.productid ??
        props.productId;

    // Get Correct Image URL
    const imageUrl = props.image
        ? props.image.startsWith("http")
            ? props.image
            : `http://localhost:8080${props.image.startsWith("/") ? "" : "/"}${props.image}`
        : "";

    // Add To Cart
    const handleAddToCart = () => {

        // Check Customer Login
        if (!user) {

            alert("Please login as a customer to add products to cart.");

            navigate("/login");

            return;
        }

        // Check Customer Role
        if (user.role !== "CUSTOMER") {

            alert("Only customers can purchase products.");

            return;
        }

        // Check Product ID
        if (productId == null) {

            console.error("Product ID Missing:", props);

            alert("Product ID is missing. Please refresh the products page.");

            return;
        }

        // Prepare Product
        const product = {

            productid: productId,

            productname: props.name ?? props.productname,

            description: props.description,

            price: props.price,

            quantity: props.quantity,

            image: props.image

        };

        console.log("PRODUCT CARD DATA:", props);

        console.log("PRODUCT ID:", productId);

        console.log("PRODUCT SENT TO CART:", product);

        // Add Product To Customer Cart
        addToCart(product, user.userid);

        const goToCart = window.confirm("Product added to cart successfully! Go to Shopping Cart?");

        if (goToCart) {
            navigate("/cart");
        }

    };

    return (

        <div className="product-card">

            <img
                src={imageUrl}
                alt={props.name ?? props.productname}
                onError={(e) => {
                    console.error("Product image failed to load:", imageUrl);
                    e.target.onerror = null;
                    e.target.src = "/no-image.png";
                }}
            />

            <div className="product-info">

                <h3>{props.name ?? props.productname}</h3>

                <p>{props.description}</p>

                <h4>₹{props.price}</h4>

                <p>
                    Quantity: {props.quantity}
                </p>

                <Link to={`/product/${productId}`}>

                    <button>
                        View Product
                    </button>

                </Link>

                <br />
                <br />

                {user?.role === "CUSTOMER" && (

                    <button onClick={handleAddToCart}>
                        Add to Cart
                    </button>

                )}

            </div>

        </div>

    );

}
