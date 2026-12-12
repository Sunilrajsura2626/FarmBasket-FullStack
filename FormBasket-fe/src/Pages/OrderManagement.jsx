import { useEffect, useState } from "react";
import API from "../Service/Api";
import "./CSS/OrderManagement.css";

export default function OrderManagement() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedOrder, setSelectedOrder] = useState(null);

    const getOrders = async () => {

        try {
            setLoading(true);
            setError("");

            const response = await API.get("/order/all");

            setOrders(response.data);

        } catch (error) {

            console.error("Order Fetch Error:", error);
            setError("Unable to load orders.");

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        getOrders();
    }, []);

    // Update Order Status
    const handleStatusChange = async (orderId, status) => {

        try {

            if (!orderId) {
                alert("Order ID is missing!");
                return;
            }

            await API.put(
                `/order/admin/update-status/${orderId}?status=${encodeURIComponent(status)}`
            );

            alert("Order status updated successfully!");

            getOrders();

        } catch (error) {

            console.error("Order Status Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to update order status!"
            );
        }
    };

    // Get Order ID
    const getOrderId = (order) => {

        return order.orderid ?? order.orderId ?? order.id;
    };

    return (

        <section className="order-management">

            <div className="order-management-heading">

                <h1>Order Management</h1>

                <p>View and manage all customer orders</p>

            </div>

            <div className="order-management-container">

                <div className="order-management-top">

                    <h2>All Orders</h2>

                    <span>Total Orders: {orders.length}</span>

                </div>

                {loading ? (

                    <p className="order-message">
                        Loading orders...
                    </p>

                ) : error ? (

                    <p className="order-error">
                        {error}
                    </p>

                ) : orders.length === 0 ? (

                    <p className="order-message">
                        No orders found.
                    </p>

                ) : (

                    <div className="order-table-container">

                        <table className="order-table">

                            <thead>

                                <tr>
                                    <th>S.No</th>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Order Date</th>
                                    <th>Total Amount</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {orders.map((order, index) => {

                                    const orderId = getOrderId(order);

                                    return (

                                        <tr key={orderId ?? index}>

                                            <td>{index + 1}</td>

                                            <td>{orderId}</td>

                                            <td>
                                                {order.customer?.username ||
                                                    order.customer?.customerName ||
                                                    order.customername ||
                                                    order.customerName ||
                                                    "Customer"}
                                            </td>

                                            <td>
                                                {order.orderdate
                                                    ? new Date(order.orderdate).toLocaleDateString()
                                                    : order.orderDate
                                                        ? new Date(order.orderDate).toLocaleDateString()
                                                        : "-"}
                                            </td>

                                            <td>
                                                ₹{order.totalamount ?? order.totalAmount ?? 0}
                                            </td>

                                            <td>

                                                <span className="order-status">
                                                    {order.status || "PLACED"}
                                                </span>

                                            </td>

                                            <td className="order-actions">

                                                <button
                                                    className="order-view-btn"
                                                    onClick={() => setSelectedOrder(order)}
                                                >
                                                    View
                                                </button>

                                                <select
                                                    value={order.status || "PLACED"}
                                                    onChange={(e) =>
                                                        handleStatusChange(
                                                            orderId,
                                                            e.target.value
                                                        )
                                                    }
                                                >

                                                    <option value="PLACED">
                                                        Placed
                                                    </option>

                                                    <option value="ACCEPTED">
                                                        Accepted
                                                    </option>

                                                    <option value="CONFIRMED">
                                                        Confirmed
                                                    </option>

                                                    <option value="PROCESSING">
                                                        Processing
                                                    </option>

                                                    <option value="SHIPPED">
                                                        Shipped
                                                    </option>

                                                    <option value="DELIVERED">
                                                        Delivered
                                                    </option>

                                                    <option value="CANCELLED">
                                                        Cancelled
                                                    </option>

                                                </select>

                                            </td>

                                        </tr>

                                    );

                                })}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

            {selectedOrder && (

                <div className="order-view-overlay">

                    <div className="order-view-form">

                        <h2>Order Details</h2>

                        <p>
                            <strong>Order ID:</strong>{" "}
                            {getOrderId(selectedOrder)}
                        </p>

                        <p>
                            <strong>Customer:</strong>{" "}
                            {selectedOrder.customer?.username ||
                                selectedOrder.customer?.customerName ||
                                selectedOrder.customername ||
                                selectedOrder.customerName ||
                                "Customer"}
                        </p>

                        <p>
                            <strong>Order Date:</strong>{" "}
                            {selectedOrder.orderdate ||
                                selectedOrder.orderDate ||
                                "-"}
                        </p>

                        <p>
                            <strong>Total Amount:</strong>{" "}
                            ₹{selectedOrder.totalamount ??
                                selectedOrder.totalAmount ?? 0}
                        </p>

                        <p>
                            <strong>Status:</strong>{" "}
                            {selectedOrder.status || "PLACED"}
                        </p>

                        <button
                            className="order-close-btn"
                            onClick={() => setSelectedOrder(null)}
                        >
                            Close
                        </button>

                    </div>

                </div>

            )}

        </section>

    );

}