import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import useProducts from "../Hooks/useProducts";
import useFarmer from "../Hooks/useFarmer";
import { CategoryContext } from "../Context/CategoryContext";
import ProductImageApi from "../Service/ProductImageApi";

import "./CSS/FarmerAddProduct.css";

export default function FarmerAddProduct() {

    const { addProduct, error } = useProducts();

    const { farmer } = useFarmer();

    const { categories, getCategories } = useContext(CategoryContext);

    const navigate = useNavigate();

    const [form, setForm] = useState({
        productname: "",
        description: "",
        price: "",
        quantity: "",
        image: "",
        categoryid: ""
    });

    const [selectedImage, setSelectedImage] = useState(null);

    const [previewImage, setPreviewImage] = useState("");

    const [uploading, setUploading] = useState(false);

    const [imageError, setImageError] = useState("");

    // Image Type
    const [imageType, setImageType] = useState("url");

    useEffect(() => {

        getCategories();

    }, []);

    // Handle Input Changes
    const Handling_Change = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    // Handle Image Type Change
    const handleImageTypeChange = (e) => {

        setImageType(e.target.value);

        setSelectedImage(null);

        setPreviewImage("");

        setImageError("");

        setForm({
            ...form,
            image: ""
        });

    };

    // Handle Image URL
    const handleImageUrlChange = (e) => {

        const imageUrl = e.target.value;

        setForm({
            ...form,
            image: imageUrl
        });

        setPreviewImage(imageUrl);

        setImageError("");

    };

    // Select Image
    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (!file) {
            return;
        }

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {

            setImageError("Only JPG, PNG and WEBP images allowed");

            e.target.value = "";

            return;
        }

        if (file.size > 5 * 1024 * 1024) {

            setImageError("Image size must be below 5MB");

            e.target.value = "";

            return;
        }

        setSelectedImage(file);

        setPreviewImage(URL.createObjectURL(file));

        setImageError("");

        setForm({
            ...form,
            image: ""
        });

    };

    // Upload Image
    const handleImageUpload = async () => {

        if (!selectedImage) {

            setImageError("Please select an image");

            return null;
        }

        try {

            setUploading(true);

            const formData = new FormData();

            formData.append("image", selectedImage);

            const response = await ProductImageApi.post(
                "/product-image/upload",
                formData
            );

            setImageError("");

            return response.data.imageUrl;

        } catch (error) {

            console.log("IMAGE UPLOAD ERROR:", error);

            console.log("SERVER RESPONSE:", error.response);

            console.log("ERROR MESSAGE:", error.response?.data);

            if (error.response) {

                setImageError(
                    error.response.data?.message ||
                    error.response.data?.error ||
                    "Server upload failed"
                );

            } else {

                setImageError("Backend server is not responding");

            }

            return null;

        } finally {

            setUploading(false);

        }

    };

    // Add Product
    const handle_Submit = async (event) => {

        event.preventDefault();

        if (!farmer) {

            navigate("/farmer-login");

            return;
        }

        let imageUrl = "";

        // Image URL Option
        if (imageType === "url") {

            imageUrl = form.image.trim();

            if (!imageUrl) {

                setImageError("Please enter an image URL");

                return;

            }

        }

        // Choose File Option
        if (imageType === "file") {

            imageUrl = await handleImageUpload();

            if (!imageUrl) {

                return;

            }

        }

        const productData = {

            productname: form.productname,

            description: form.description,

            price: Number(form.price),

            quantity: String(form.quantity),

            image: imageUrl

        };

        const response = await addProduct(
            productData,
            farmer.farmerid,
            Number(form.categoryid)
        );

        if (response) {

            setForm({
                productname: "",
                description: "",
                price: "",
                quantity: "",
                image: "",
                categoryid: ""
            });

            setSelectedImage(null);

            setPreviewImage("");

            setImageType("url");

            setImageError("");

        }

    };

    if (!farmer) {

        return null;

    }

    return (

        <section className="farmer-add-product">

            <div className="add-product-box">

                <h1>Add New Product</h1>

                <p>Add your fresh farm products to FarmBasket</p>

                <form onSubmit={handle_Submit}>

                    <div className="input-group">

                        <label>Product Name</label>

                        <input
                            type="text"
                            name="productname"
                            placeholder="Enter product name"
                            value={form.productname}
                            onChange={Handling_Change}
                            required
                        />

                    </div>

                    <div className="input-group">

                        <label>Description</label>

                        <textarea
                            name="description"
                            placeholder="Enter product description"
                            value={form.description}
                            onChange={Handling_Change}
                            required
                        />

                    </div>

                    <div className="input-group">

                        <label>Category</label>

                        <select
                            name="categoryid"
                            value={form.categoryid}
                            onChange={Handling_Change}
                            required
                        >

                            <option value="">Select Category</option>

                            {categories.map((category) => (

                                <option
                                    key={category.categoryid}
                                    value={category.categoryid}
                                >

                                    {category.categoryname}

                                </option>

                            ))}

                        </select>

                    </div>

                    <div className="input-group">

                        <label>Price</label>

                        <input
                            type="number"
                            name="price"
                            placeholder="Enter price"
                            value={form.price}
                            onChange={Handling_Change}
                            min="1"
                            required
                        />

                    </div>

                    <div className="input-group">

                        <label>Quantity</label>

                        <input
                            type="number"
                            name="quantity"
                            placeholder="Enter quantity"
                            value={form.quantity}
                            onChange={Handling_Change}
                            min="1"
                            required
                        />

                    </div>

                    {/* Product Image Type */}

                    <div className="input-group">

                        <label>Product Image</label>

                        <select
                            value={imageType}
                            onChange={handleImageTypeChange}
                        >

                            <option value="url">Image URL</option>

                            <option value="file">Choose File</option>

                        </select>

                    </div>

                    {/* Image URL */}

                    {imageType === "url" && (

                        <div className="input-group">

                            <label>Enter Image URL</label>

                            <input
                                type="url"
                                placeholder="Paste product image URL"
                                value={form.image}
                                onChange={handleImageUrlChange}
                                required
                            />

                        </div>

                    )}

                    {/* Choose File */}

                    {imageType === "file" && (

                        <div className="input-group">

                            <label>Choose Product Image</label>

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImageChange}
                                required={!selectedImage}
                            />

                            <small>
                                JPG, PNG, WEBP | Maximum 5MB
                            </small>

                        </div>

                    )}

                    {/* Image Preview */}

                    {previewImage && (

                        <div className="image-preview">

                            <img
                                src={previewImage}
                                alt="Product Preview"
                                onError={() => {

                                    if (imageType === "url") {

                                        setImageError("Invalid image URL");

                                    }

                                }}
                            />

                        </div>

                    )}

                    {imageError && (

                        <p className="error-message">
                            {imageError}
                        </p>

                    )}

                    {error && (

                        <p className="error-message">
                            {error}
                        </p>

                    )}

                    <button
                        type="submit"
                        disabled={uploading}
                    >

                        {uploading ? "Uploading..." : "Add Product"}

                    </button>

                </form>

                <button
                    className="back-btn"
                    onClick={() => navigate("/farmer-dashboard")}
                >

                    Back to Dashboard

                </button>

            </div>

        </section>

    );

}
