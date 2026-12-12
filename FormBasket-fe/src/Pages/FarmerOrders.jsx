import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useFarmer from "../Hooks/useFarmer";
import API from "../Service/Api";

import "./CSS/FarmerOrders.css";

export default function FarmerOrders() {

    const { farmer } = useFarmer();

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingOrder, setUpdatingOrder] = useState(null);

    // Get Farmer Orders
    useEffect(() => {

        if (!farmer) {
            navigate("/farmer-login");
            return;
        }

        const getFarmerOrders = async () => {

            try {

                setLoading(true);

                const response = await API.get(
                    `/order/farmer/${farmer.farmerid}`
                );

                setOrders(response.data);

                setError("");

                console.log("FARMER ORDERS:", response.data);

            }
            catch (error) {

                console.log("Farmer Orders Error:", error);

                setError("Unable to load orders.");

            }
            finally {

                setLoading(false);

            }

        };

        getFarmerOrders();

    }, [farmer, navigate]);

    // Update Order Status
    const handleStatusChange = async (orderId, status) => {

        try {

            setUpdatingOrder(orderId);

            await API.put(
                `/order/update-status/${orderId}`,
                null,
                {
                    params: {
                        status: status
                    }
                }
            );

            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order.orderid === orderId
                        ? { ...order, status: status }
                        : order
                )
            );

            alert("Order status updated successfully!");

        }
        catch (error) {

            console.log("Status Update Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to update order status."
            );

        }
        finally {

            setUpdatingOrder(null);

        }

    };

    if (!farmer) {
        return null;
    }

    if (loading) {

        return (
            <h2 className="farmer-orders-message">
                Loading Orders...
            </h2>
        );

    }

    return (

        <section className="farmer-orders-container">

            <h1>Customer Orders</h1>

            <p className="farmer-orders-subtitle">
                Manage orders received for your farm products.
            </p>

            {error && (
                <p className="farmer-orders-error">
                    {error}
                </p>
            )}

            {orders.length === 0 && !error ? (

                <h2 className="no-farmer-orders">
                    No Orders Received Yet!
                </h2>

            ) : (

                <div className="farmer-orders-list">

                    {orders.map((order) => (

                        <div
                            className="farmer-order-card"
                            key={order.orderid}
                        >

                            <div className="farmer-order-header">

                                <h2>
                                    Order #{order.orderid}
                                </h2>

                                <span className={`farmer-order-status ${order.status?.toLowerCase()}`}>
                                    {order.status}
                                </span>

                            </div>

                            <div className="farmer-order-details">

                                <h3>{order.productname}</h3>

                                <p>
                                    <strong>Customer:</strong>{" "}
                                    {order.customername}
                                </p>

                                <p>
                                    <strong>Phone:</strong>{" "}
                                    {order.customerphone}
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
                                    <strong>Delivery Address:</strong>{" "}
                                    {order.deliveryaddress}
                                </p>

                                <p>
                                    <strong>Order Date:</strong>{" "}
                                    {order.orderdate
                                        ? new Date(order.orderdate).toLocaleString()
                                        : "Not Available"}
                                </p>

                            </div>

                            <div className="farmer-order-update">

                                <label>
                                    Update Order Status
                                </label>

                                <select
                                    value={order.status}
                                    disabled={updatingOrder === order.orderid}
                                    onChange={(e) =>
                                        handleStatusChange(
                                            order.orderid,
                                            e.target.value
                                        )
                                    }
                                >

                                    <option value="PLACED">
                                        PLACED
                                    </option>

                                    <option value="ACCEPTED">
                                        ACCEPTED
                                    </option>

                                    <option value="SHIPPED">
                                        SHIPPED
                                    </option>

                                    <option value="DELIVERED">
                                        DELIVERED
                                    </option>

                                </select>

                                {updatingOrder === order.orderid && (
                                    <p>Updating status...</p>
                                )}

                            </div>

                        </div>

                    ))}

                </div>

            )}

            <button
                className="farmer-orders-back"
                onClick={() => navigate("/farmer-dashboard")}
            >
                Back to Dashboard
            </button>

        </section>

    );

}