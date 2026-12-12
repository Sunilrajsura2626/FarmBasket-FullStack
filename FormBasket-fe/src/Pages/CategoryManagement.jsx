import { useEffect, useState } from "react";
import API from "../Service/Api";
import "./CSS/CategoryManagement.css";

export default function CategoryManagement() {

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editCategory, setEditCategory] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        categoryname: "",
        description: "",
        image: ""
    });

    // Get All Categories
    const getCategories = async () => {
        try {
            setLoading(true);

            const response = await API.get("/category/getall");

            setCategories(response.data);

        } catch (error) {
            console.error("Category Fetch Error:", error);
            alert("Unable to load categories!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getCategories();
    }, []);

    // Handle Input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Open Add Form
    const handleAdd = () => {
        setEditCategory(null);

        setFormData({
            categoryname: "",
            description: "",
            image: ""
        });

        setShowForm(true);
    };

    // Open Edit Form
    const handleEdit = (category) => {
        setEditCategory(category);

        setFormData({
            categoryname: category.categoryname || "",
            description: category.description || "",
            image: category.image || ""
        });

        setShowForm(true);
    };

    // Save or Update Category
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            if (editCategory) {

                await API.put(
                    `/category/update/${editCategory.categoryid}`,
                    formData
                );

                alert("Category updated successfully!");

            } else {

                await API.post("/category/save", formData);

                alert("Category added successfully!");
            }

            setShowForm(false);
            setEditCategory(null);

            setFormData({
                categoryname: "",
                description: "",
                image: ""
            });

            getCategories();

        } catch (error) {
            console.error("Category Save Error:", error);
            alert("Unable to save category!");
        }
    };

    // Delete Category
    const handleDelete = async (categoryId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (!confirmDelete) return;

        try {

            await API.delete(`/category/delete/${categoryId}`);

            alert("Category deleted successfully!");

            getCategories();

        } catch (error) {
            console.error("Category Delete Error:", error);
            alert("Unable to delete category!");
        }
    };

    return (
        <section className="category-management">

            <div className="category-management-heading">

                <div>
                    <h1>Category Management</h1>
                    <p>View and manage product categories</p>
                </div>

                <button
                    className="add-category-btn"
                    onClick={handleAdd}
                >
                    + Add Category
                </button>

            </div>

            <div className="category-management-container">

                <div className="category-management-top">

                    <h2>All Categories</h2>

                    <span>
                        Total Categories: {categories.length}
                    </span>

                </div>

                {loading ? (

                    <p className="category-message">
                        Loading categories...
                    </p>

                ) : categories.length === 0 ? (

                    <p className="category-message">
                        No categories found.
                    </p>

                ) : (

                    <div className="category-table-container">

                        <table className="category-table">

                            <thead>
                                <tr>
                                    <th>S.No</th>
                                    <th>Image</th>
                                    <th>Category Name</th>
                                    <th>Description</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {categories.map((category, index) => (

                                    <tr key={category.categoryid}>

                                        <td>{index + 1}</td>

                                        <td>
                                            <img
                                                src={category.image}
                                                alt={category.categoryname}
                                                className="category-image"
                                            />
                                        </td>

                                        <td>{category.categoryname}</td>

                                        <td>{category.description}</td>

                                        <td className="category-actions">

                                            <button
                                                className="category-edit-btn"
                                                onClick={() => handleEdit(category)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="category-delete-btn"
                                                onClick={() => handleDelete(category.categoryid)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

            {showForm && (

                <div className="category-edit-overlay">

                    <div className="category-edit-form">

                        <h2>
                            {editCategory ? "Edit Category" : "Add Category"}
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <label>Category Name</label>

                            <input
                                type="text"
                                name="categoryname"
                                value={formData.categoryname}
                                onChange={handleChange}
                                placeholder="Enter category name"
                                required
                            />

                            <label>Description</label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter description"
                                required
                            />

                            <label>Image URL</label>

                            <input
                                type="text"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                placeholder="Enter image URL"
                                required
                            />

                            <div className="category-form-buttons">

                                <button
                                    type="submit"
                                    className="category-save-btn"
                                >
                                    {editCategory ? "Update Category" : "Save Category"}
                                </button>

                                <button
                                    type="button"
                                    className="category-cancel-btn"
                                    onClick={() => setShowForm(false)}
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
