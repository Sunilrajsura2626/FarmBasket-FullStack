import { useEffect, useState } from "react";
import API from "../Service/Api";
import "./CSS/FarmerManagement.css";

export default function FarmerManagement() {

    const [farmers, setFarmers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [editFarmer, setEditFarmer] = useState(null);

    const [formData, setFormData] = useState({
        farmername: "",
        email: "",
        phone: "",
        farmname: "",
        address: ""
    });

    const getFarmers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/farmer/getall");

            setFarmers(response.data);

        } catch (error) {
            console.error("Farmer Fetch Error:", error);
            setError("Unable to load farmers.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getFarmers();
    }, []);

    const handleEdit = (farmer) => {
        setEditFarmer(farmer);

        setFormData({
            farmername: farmer.farmername || "",
            email: farmer.email || "",
            phone: farmer.phone || "",
            farmname: farmer.farmname || "",
            address: farmer.address || ""
        });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        const farmerId = editFarmer.farmerid ??
            editFarmer.farmerId ??
            editFarmer.id;

        if (!farmerId) {
            alert("Farmer ID is missing!");
            return;
        }

        try {
            await API.put(`/farmer/update/${farmerId}`, formData);

            alert("Farmer updated successfully!");

            setEditFarmer(null);
            getFarmers();

        } catch (error) {
            console.error("Farmer Update Error:", error);
            alert("Unable to update farmer!");
        }
    };

    const handleDelete = async (farmer) => {
        const farmerId = farmer.farmerid ??
            farmer.farmerId ??
            farmer.id;

        if (!farmerId) {
            alert("Farmer ID is missing!");
            return;
        }

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this farmer?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/farmer/delete/${farmerId}`);

            alert("Farmer deleted successfully!");

            getFarmers();

        } catch (error) {
    console.error("Farmer Delete Error:", error.response?.data);
    console.error("Status:", error.response?.status);

    alert(
        error.response?.data ||
        "Unable to delete farmer!"
    );
}
    };

    return (
        <section className="farmer-management">

            <div className="farmer-management-heading">
                <h1>Farmer Management</h1>
                <p>View and manage registered farmers</p>
            </div>

            <div className="farmer-management-container">

                <div className="farmer-management-top">
                    <h2>Registered Farmers</h2>
                    <span>Total Farmers: {farmers.length}</span>
                </div>

                {loading ? (
                    <p className="farmer-message">Loading farmers...</p>
                ) : error ? (
                    <p className="farmer-error">{error}</p>
                ) : farmers.length === 0 ? (
                    <p className="farmer-message">
                        No registered farmers found.
                    </p>
                ) : (

                    <div className="farmer-table-container">

                        <table className="farmer-table">

                            <thead>
                                <tr>
                                    <th>S.No</th>
                                    <th>Farmer Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Farm Name</th>
                                    <th>Address</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {farmers.map((farmer, index) => {

                                    const farmerId = farmer.farmerid ??
                                        farmer.farmerId ??
                                        farmer.id;

                                    return (
                                        <tr key={farmerId ?? index}>
                                            <td>{index + 1}</td>
                                            <td>{farmer.farmername}</td>
                                            <td>{farmer.email}</td>
                                            <td>{farmer.phone}</td>
                                            <td>{farmer.farmname}</td>
                                            <td>{farmer.address}</td>

                                            <td className="farmer-actions">

                                                <button
                                                    className="farmer-edit-btn"
                                                    onClick={() => handleEdit(farmer)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="farmer-delete-btn"
                                                    onClick={() => handleDelete(farmer)}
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

            {editFarmer && (

                <div className="farmer-edit-overlay">

                    <div className="farmer-edit-form">

                        <h2>Edit Farmer</h2>

                        <form onSubmit={handleUpdate}>

                            <label>Farmer Name</label>
                            <input
                                type="text"
                                name="farmername"
                                value={formData.farmername}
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

                            <label>Farm Name</label>
                            <input
                                type="text"
                                name="farmname"
                                value={formData.farmname}
                                onChange={handleChange}
                                required
                            />

                            <label>Address</label>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                            />

                            <div className="farmer-form-buttons">

                                <button type="submit" className="farmer-save-btn">
                                    Update Farmer
                                </button>

                                <button
                                    type="button"
                                    className="farmer-cancel-btn"
                                    onClick={() => setEditFarmer(null)}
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
