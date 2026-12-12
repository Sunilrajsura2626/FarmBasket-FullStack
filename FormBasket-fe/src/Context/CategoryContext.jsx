import { createContext, useState } from "react";
import API from "../Service/Api";

export const CategoryContext = createContext();

export default function CategoryProvider({ children }) {

    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");

    // Get All Categories
    const getCategories = async () => {
        try {
            let response = await API.get("/category/getall");

            setCategories(response.data);
            setError("");

        }
        catch (error) {
            console.log(error);
            setError("Unable to load categories. Please try again later.");
        }
    };

    // Add Category
    const addCategory = async (category) => {
        try {
            await API.post("/category/save", category);

            alert("Category added successfully");

            getCategories();
        }
        catch (error) {
            console.log(error);
            setError("Unable to add category. Please try again.");
        }
    };

    // Update Category
    const updateCategory = async (id, updatedCategory) => {
        try {
            await API.put(`/category/update/${id}`, updatedCategory);

            alert("Category updated successfully");

            getCategories();
        }
        catch (error) {
            console.log(error);
            setError("Unable to update category. Please try again.");
        }
    };

    // Delete Category
    const deleteCategory = async (id) => {
        try {
            await API.delete(`/category/delete/${id}`);

            alert("Category deleted successfully");

            getCategories();
        }
        catch (error) {
            console.log(error);
            setError("Unable to delete category. Please try again.");
        }
    };

    return (
        <CategoryContext.Provider
            value={{
                categories,
                error,
                getCategories,
                addCategory,
                updateCategory,
                deleteCategory
            }}
        >
            {children}
        </CategoryContext.Provider>
    );
}