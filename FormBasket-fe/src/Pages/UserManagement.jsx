import { useEffect, useState } from "react";
import API from "../Service/Api";
import "./CSS/UserManagement.css";

export default function UserManagement() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [editUser, setEditUser] = useState(null);

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        phone: ""
    });

    // Load All Customers
    const getUsers = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await API.get("/user/getall");

            console.log("User API Response:", response.data);

            let userData = response.data;

            // Handle Different Response Formats
            if (!Array.isArray(userData)) {

                if (Array.isArray(userData.users)) {
                    userData = userData.users;
                }
                else if (Array.isArray(userData.data)) {
                    userData = userData.data;
                }
                else {
                    console.error("Invalid User API Response:", userData);
                    throw new Error("Backend response is not a user list");
                }

            }

            const customers = userData.filter(
                user => user.role?.toUpperCase() === "CUSTOMER"
            );

            setUsers(customers);

        } catch (error) {

            console.error("User Fetch Error:", error);

            console.error(
                "HTTP Status:",
                error.response?.status
            );

            console.error(
                "Backend Response:",
                error.response?.data
            );

            console.error(
                "Authorization:",
                error.config?.headers?.Authorization
                    ? "Token Sent"
                    : "Token Missing"
            );

            setUsers([]);

            setError(
                error.response?.status
                    ? `Unable to load users. Status: ${error.response.status}`
                    : error.message || "Unable to connect to backend server."
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        getUsers();
    }, []);

    // Edit User
    const handleEdit = (user) => {

        setEditUser(user);

        setFormData({
            username: user.username || "",
            email: user.email || "",
            phone: user.phone || ""
        });

    };

    // Form Change
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // Update User
    const handleUpdate = async (e) => {

        e.preventDefault();

        const userId = editUser.userid ?? editUser.userId ?? editUser.id;

        if (!userId) {
            alert("User ID is missing!");
            return;
        }

        try {

            await API.put(`/user/update/${userId}`, formData);

            alert("User updated successfully!");

            setEditUser(null);

            getUsers();

        } catch (error) {

            console.error("Update Error:", error);
            console.error("Backend Response:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Unable to update user!"
            );

        }

    };

    // Delete User
    const handleDelete = async (user) => {

        const userId = user.userid ?? user.userId ?? user.id;

        if (!userId) {
            alert("User ID is missing!");
            return;
        }

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {

            await API.delete(`/user/delete/${userId}`);

            alert("User deleted successfully!");

            getUsers();

        } catch (error) {

            console.error("Delete Error:", error);
            console.error("Backend Response:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Unable to delete user!"
            );

        }

    };

    return (

        <section className="user-management">

            <div className="user-management-heading">

                <h1>User Management</h1>

                <p>View and manage registered customers</p>

            </div>

            <div className="user-management-container">

                <div className="user-management-top">

                    <h2>Registered Users</h2>

                    <span>Total Users: {users.length}</span>

                </div>

                {loading ? (

                    <p className="user-message">
                        Loading users...
                    </p>

                ) : error ? (

                    <p className="user-error">
                        {error}
                    </p>

                ) : users.length === 0 ? (

                    <p className="user-message">
                        No registered customers found.
                    </p>

                ) : (

                    <div className="user-table-container">

                        <table className="user-table">

                            <thead>

                                <tr>
                                    <th>S.No</th>
                                    <th>User Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Role</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {users.map((user, index) => {

                                    const userId =
                                        user.userid ??
                                        user.userId ??
                                        user.id;

                                    return (

                                        <tr key={userId ?? index}>

                                            <td>{index + 1}</td>
                                            <td>{user.username}</td>
                                            <td>{user.email}</td>
                                            <td>{user.phone}</td>
                                            <td>{user.role}</td>

                                            <td className="user-actions">

                                                <button
                                                    className="edit-btn"
                                                    onClick={() => handleEdit(user)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() => handleDelete(user)}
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

            {editUser && (

                <div className="user-edit-overlay">

                    <div className="user-edit-form">

                        <h2>Edit User</h2>

                        <form onSubmit={handleUpdate}>

                            <label>User Name</label>

                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />

                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <label>Phone</label>

                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />

                            <div className="user-form-buttons">

                                <button
                                    type="submit"
                                    className="save-btn"
                                >
                                    Update User
                                </button>

                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() => setEditUser(null)}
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