import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "./CSS/Cart.css";
import useProducts from "../Hooks/useProducts";
import useAuth from "../Hooks/useAuth";

export default function Cart() {

    const {
        cart,
        loadCart,
        removeFromCart,
        updateCartQuantity
    } = useProducts();

    const { user } = useAuth();

    const navigate = useNavigate();

    // Load Customer Cart
    useEffect(() => {

        if (user?.userid && user?.role === "CUSTOMER") {
            loadCart(user.userid);
        }

    }, [user?.userid, user?.role]);

    // Increase Quantity
    function increaseQuantity(id) {

        const item = cart.find(
            (item) => String(item.productid) === String(id)
        );

        if (item) {

            updateCartQuantity(
                id,
                Number(item.cartQuantity) + 1,
                user.userid
            );

        }

    }

    // Decrease Quantity
    function decreaseQuantity(id) {

        const item = cart.find(
            (item) => String(item.productid) === String(id)
        );

        if (item && item.cartQuantity > 1) {

            updateCartQuantity(
                id,
                Number(item.cartQuantity) - 1,
                user.userid
            );

        }

    }

    // Total Amount
    const totalAmount = cart.reduce(
        (total, item) =>
            total + Number(item.price) * Number(item.cartQuantity),
        0
    );

    // Proceed to Checkout
    function handleCheckout() {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const orderProducts = cart.map((item) => {

            const productId = item.productid ?? item.id;

            return {
                ...item,
                productid: productId,
                cartQuantity: Number(item.cartQuantity) || 1
            };

        });

        const missingProduct = orderProducts.find(
            (item) => item.productid == null
        );

        if (missingProduct) {
            alert("Product ID is missing. Please add the product again.");
            return;
        }

        navigate("/place-order", {

            state: {
                cart: orderProducts,
                totalAmount: totalAmount
            }

        });

    }

    // Customer Access Check
    if (!user || user.role !== "CUSTOMER") {

        return (

            <section className="cart-page">

                <div className="empty-cart">

                    <h2>Customer Login Required!</h2>

                    <p>
                        Please login as a customer to access your shopping cart.
                    </p>

                    <button onClick={() => navigate("/login")}>
                        User Login
                    </button>

                </div>

            </section>

        );

    }

    return (

        <section className="cart-page">

            <h1>My Shopping Cart</h1>

            {cart.length > 0 ? (

                <div className="cart-container">

                    <div className="cart-items">

                        {cart.map((item) => (

                            <div
                                className="cart-item"
                                key={item.productid ?? item.id}
                            >

                                <img
                                    src={
                                        item.image?.startsWith("http")
                                            ? item.image
                                            : `http://localhost:8080${item.image?.startsWith("/") ? "" : "/"}${item.image || ""}`
                                    }
                                    alt={item.productname}
                                />

                                <div className="cart-item-info">

                                    <h3>{item.productname}</h3>

                                    <p>
                                        Price: ₹{item.price}
                                    </p>

                                    <div className="quantity-control">

                                        <button
                                            onClick={() =>
                                                decreaseQuantity(item.productid)
                                            }
                                        >
                                            -
                                        </button>

                                        <span>
                                            {item.cartQuantity}
                                        </span>

                                        <button
                                            onClick={() =>
                                                increaseQuantity(item.productid)
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <h4>
                                        Total: ₹
                                        {Number(item.price) *
                                            Number(item.cartQuantity)}
                                    </h4>

                                    <button
                                        className="remove-btn"
                                        onClick={() =>
                                            removeFromCart(
                                                item.productid,
                                                user.userid
                                            )
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="cart-summary">

                        <h2>Order Summary</h2>

                        <p>
                            Items: {cart.length}
                        </p>

                        <h3>
                            Total Amount: ₹{totalAmount}
                        </h3>

                        <button
                            className="checkout-btn"
                            onClick={handleCheckout}
                        >
                            Proceed to Checkout
                        </button>

                    </div>

                </div>

            ) : (

                <div className="empty-cart">

                    <h2>Your Cart is Empty!</h2>

                    <p>
                        Add some fresh products to your cart.
                    </p>

                </div>

            )}

        </section>

    );

}
