import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import API from "../Service/Api";

import "./CSS/MyOrders.css";

export default function MyOrders() {

    const { user } = useContext(AuthContext);

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [cancellingOrderId, setCancellingOrderId] = useState(null);
    const [error, setError] = useState("");

    // Fetch Customer Orders
    const getMyOrders = async (showLoading = false) => {

        if (!user || !user.userid) {
            setError("Please login to view your orders.");
            setLoading(false);
            return;
        }

        try {

            if (showLoading) {
                setLoading(true);
            } else {
                setRefreshing(true);
            }

            const response = await API.get(
                `/order/customer/${user.userid}`
            );

            setOrders(response.data);
            setError("");

        }
        catch (error) {

            console.log("My Orders Error:", error);

            setError("Unable to load your orders.");

        }
        finally {

            setLoading(false);
            setRefreshing(false);

        }

    };

    // Cancel Customer Order
    const cancelOrder = async (orderid) => {

        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) {
            return;
        }

        try {

            setCancellingOrderId(orderid);

            const response = await API.put(
                `/order/cancel/${orderid}/${user.userid}`
            );

            // Update Order Immediately
            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order.orderid === orderid
                        ? {
                            ...order,
                            status: response.data.status
                        }
                        : order
                )
            );

            alert("Order cancelled successfully!");

        }
        catch (error) {

            console.log("Cancel Order Error:", error);

            const errorMessage =
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to cancel this order.";

            alert(errorMessage);

        }
        finally {

            setCancellingOrderId(null);

        }

    };

    // Initial Fetch + Automatic Refresh
    useEffect(() => {

        if (!user?.userid) {
            setLoading(false);
            setError("Please login to view your orders.");
            return;
        }

        getMyOrders(true);

        const interval = setInterval(() => {
            getMyOrders();
        }, 15000);

        return () => clearInterval(interval);

    }, [user?.userid]);

    // Get Tracking Stage
    const getTrackingStage = (status) => {

        switch (status?.toUpperCase()) {

            case "PLACED":
                return 0;

            case "ACCEPTED":
            case "CONFIRMED":
            case "PROCESSING":
                return 1;

            case "SHIPPED":
                return 2;

            case "DELIVERED":
                return 3;

            default:
                return -1;

        }

    };

    const trackingSteps = [
        "Order Placed",
        "Accepted",
        "Shipped",
        "Delivered"
    ];

    if (loading) {

        return (
            <h2 className="orders-message">
                Loading your orders...
            </h2>
        );

    }

    if (!user) {

        return (
            <h2 className="orders-message">
                Please login to view your orders.
            </h2>
        );

    }

    return (

        <div className="my-orders-container">

            <div className="my-orders-header">

                <div>

                    <h1>My Orders</h1>

                    <p>Track your FarmBasket orders here.</p>

                </div>

                <button
                    className="orders-refresh-btn"
                    onClick={() => getMyOrders()}
                    disabled={refreshing}
                >
                    {refreshing ? "Refreshing..." : "Refresh Orders"}
                </button>

            </div>

            {error && (
                <p className="orders-error">
                    {error}
                </p>
            )}

            {orders.length === 0 && !error ? (

                <h2 className="no-orders">
                    You haven't placed any orders yet!
                </h2>

            ) : (

                <div className="orders-list">

                    {orders.map((order) => {

                        const currentStage = getTrackingStage(order.status);

                        const isCancelled =
                            order.status?.toUpperCase() === "CANCELLED";

                        const canCancel =
                            order.status?.toUpperCase() === "PLACED";

                        return (

                            <div
                                className="order-card"
                                key={order.orderid}
                            >

                                {/* Order Header */}

                                <div className="order-header">

                                    <h3>
                                        Order #{order.orderid}
                                    </h3>

                                    <span className={`order-status ${order.status?.toLowerCase()}`}>
                                        {order.status}
                                    </span>

                                </div>

                                {/* Order Details */}

                                <div className="order-details">

                                    <p>
                                        <strong>Product:</strong>{" "}
                                        {order.productname}
                                    </p>

                                    <p>
                                        <strong>Quantity:</strong>{" "}
                                        {order.quantity}
                                    </p>

                                    <p>
                                        <strong>Unit Price:</strong>{" "}
                                        ₹{order.unitprice}
                                    </p>

                                    <p>
                                        <strong>Total Amount:</strong>{" "}
                                        ₹{order.totalamount}
                                    </p>

                                    <p>
                                        <strong>Customer:</strong>{" "}
                                        {order.customername}
                                    </p>

                                    <p>
                                        <strong>Phone:</strong>{" "}
                                        {order.customerphone}
                                    </p>

                                    <p>
                                        <strong>Delivery Address:</strong>{" "}
                                        {order.deliveryaddress}
                                    </p>

                                    <p>
                                        <strong>Order Date:</strong>{" "}
                                        {order.orderdate
                                            ? new Date(order.orderdate).toLocaleString()
                                            : "Not available"}
                                    </p>

                                </div>

                                {/* Order Tracking */}

                                <div className="order-tracking">

                                    <h3>Order Tracking</h3>

                                    {isCancelled ? (

                                        <h3 className="cancelled-message">
                                            This order has been cancelled.
                                        </h3>

                                    ) : currentStage === -1 ? (

                                        <p>
                                            Current Status: {order.status}
                                        </p>

                                    ) : (

                                        <div className="tracking-progress">

                                            {trackingSteps.map((step, index) => (

                                                <div
                                                    className={`tracking-step ${
                                                        index <= currentStage ? "completed" : ""
                                                    }`}
                                                    key={step}
                                                >

                                                    <div className="tracking-circle">

                                                        {index <= currentStage ? "✓" : index + 1}

                                                    </div>

                                                    <p>{step}</p>

                                                </div>

                                            ))}

                                        </div>

                                    )}

                                    <p className="current-order-status">

                                        Current Status: <strong>{order.status}</strong>

                                    </p>

                                </div>

                                {/* Cancel Order Button */}

                                {canCancel && (

                                    <div className="cancel-order-section">

                                        <button
                                            className="cancel-order-btn"
                                            onClick={() => cancelOrder(order.orderid)}
                                            disabled={cancellingOrderId === order.orderid}
                                        >

                                            {cancellingOrderId === order.orderid
                                                ? "Cancelling..."
                                                : "Cancel Order"}

                                        </button>

                                    </div>

                                )}

                            </div>

                        );

                    })}

                </div>

            )}

        </div>

    );

}