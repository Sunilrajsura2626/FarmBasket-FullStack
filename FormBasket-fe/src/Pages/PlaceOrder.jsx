import { useState, useContext, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { AuthContext } from "../Context/AuthContext";
import useProducts from "../Hooks/useProducts";
import API from "../Service/Api";
import "./CSS/PlaceOrder.css";

export default function PlaceOrder() {

    const location = useLocation();
    const navigate = useNavigate();

    const { user } = useContext(AuthContext);

    const { clearCart } = useProducts();

    const [address, setAddress] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    // Check Cart Checkout
    const isCartCheckout = Array.isArray(location.state?.cart);

    // Get Cart Data
    const products = useMemo(() => {

        const cart = location.state?.cart;
        const singleProduct = location.state?.product;

        let items = [];

        if (Array.isArray(cart) && cart.length > 0) {
            items = cart;
        }
        else if (singleProduct) {
            items = [{
                ...singleProduct,
                cartQuantity: 1
            }];
        }

        return items.map((item) => ({
            ...item,

            productid:
                item.productid ??
                item.id ??
                item.productId,

            productname:
                item.productname ??
                item.name ??
                "Product",

            price: Number(item.price) || 0,

            cartQuantity: Number(item.cartQuantity) || 1
        }));

    }, [location.state]);

    // Total Amount
    const totalAmount = products.reduce(
        (total, item) =>
            total + item.price * item.cartQuantity,
        0
    );

    // Place Order
    const handlePlaceOrder = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess(false);

        // Customer Login Check
        if (!user || user.role !== "CUSTOMER") {
            setError("Please login as a customer before placing an order.");
            return;
        }

        if (!user.userid) {
            setError("Customer ID is missing. Please login again.");
            return;
        }

        if (products.length === 0) {
            setError("No products found. Please select a product.");
            return;
        }

        if (!address.trim()) {
            setError("Please enter your delivery address.");
            return;
        }

        setLoading(true);

        try {

            for (const item of products) {

                if (item.productid == null) {
                    throw new Error(
                        `Product ID missing for ${item.productname}. Please add the product again.`
                    );
                }

                const orderData = {

                    customerid: user.userid,

                    customername: user.username,

                    customerphone: user.phone,

                    productid: item.productid,

                    quantity: item.cartQuantity,

                    deliveryaddress: address.trim()

                };

                console.log("ORDER DATA:", orderData);

                await API.post("/order/place", orderData);

            }

            // Clear Cart Only After Cart Checkout
            if (isCartCheckout) {
                clearCart(user.userid);
            }

            setSuccess(true);

            alert("Order Placed Successfully!");

            setAddress("");

        }
        catch (err) {

            console.error("ORDER ERROR:", err);

            const errorMessage =
                err.response?.data?.message ||
                err.response?.data ||
                err.message ||
                "Something went wrong.";

            setError(
                typeof errorMessage === "string"
                    ? errorMessage
                    : "Unable to place your order."
            );

        }
        finally {

            setLoading(false);

        }

    };

    return (

        <div className="place-order-container">

            <h1>Place Your Order</h1>

            <div className="order-content">

                {/* Product Details */}

                <div className="order-products">

                    <h2>Product Details</h2>

                    {products.length > 0 ? (

                        products.map((item, index) => (

                            <div
                                className="order-product"
                                key={item.productid ?? index}
                            >

                                <img
                                    src={
                                        item.image?.startsWith("http")
                                            ? item.image
                                            : `http://localhost:8080${item.image?.startsWith("/") ? "" : "/"}${item.image || ""}`
                                    }
                                    alt={item.productname}
                                />

                                <div className="order-product-info">

                                    <h3>{item.productname}</h3>

                                    <p>
                                        Price: ₹{item.price}
                                    </p>

                                    <p>
                                        Quantity: {item.cartQuantity}
                                    </p>

                                    <h4>
                                        Total: ₹
                                        {item.price * item.cartQuantity}
                                    </h4>

                                </div>

                            </div>

                        ))

                    ) : (

                        <p>No products available.</p>

                    )}

                    <div className="order-summary">

                        <h2>Order Summary</h2>

                        <p>
                            Total Items: {products.length}
                        </p>

                        <h3>
                            Total Amount: ₹{totalAmount}
                        </h3>

                    </div>

                </div>

                {/* Delivery Address */}

                <div className="order-address">

                    <h2>Delivery Address</h2>

                    <form onSubmit={handlePlaceOrder}>

                        <textarea
                            placeholder="Enter your delivery address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            required
                        />

                        {error && (

                            <p style={{ color: "red", marginTop: "15px" }}>
                                {error}
                            </p>

                        )}

                        {success && (

                            <p style={{ color: "green", marginTop: "15px" }}>
                                Order placed successfully!
                            </p>

                        )}

                        <button
                            type="submit"
                            disabled={loading || success}
                        >

                            {loading
                                ? "Placing Order..."
                                : success
                                    ? "Order Placed"
                                    : "Confirm Order"}

                        </button>

                        {success && (

                            <button
                                type="button"
                                onClick={() => navigate("/my-orders")}
                            >
                                View My Orders
                            </button>

                        )}

                    </form>

                </div>

            </div>

        </div>

    );

}
