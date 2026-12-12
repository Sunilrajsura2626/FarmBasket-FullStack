import { createContext, useState } from "react";
import API from "../Service/Api";

export const ProductContext = createContext();

export default function ProductProvider({ children }) {

    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [cart, setCart] = useState([]);

    // Get Customer Cart
    const loadCart = (customerId) => {

        if (!customerId) {
            setCart([]);
            return;
        }

        const savedCart = JSON.parse(
            localStorage.getItem(`customerCart_${customerId}`)
        ) || [];

        const validCart = savedCart
            .map((item) => ({
                ...item,
                productid: item.productid ?? item.id ?? item.productId,
                cartQuantity: Number(item.cartQuantity) || 1
            }))
            .filter((item) => item.productid != null);

        setCart(validCart);

        localStorage.setItem(
            `customerCart_${customerId}`,
            JSON.stringify(validCart)
        );
    };

    // Save Customer Cart
    const saveCart = (customerId, updatedCart) => {

        if (!customerId) {
            return;
        }

        setCart(updatedCart);

        localStorage.setItem(
            `customerCart_${customerId}`,
            JSON.stringify(updatedCart)
        );
    };

    // Get All Products
    const getProducts = async () => {

        try {

            const response = await API.get("/product/all");

            setProducts(response.data);
            setError("");

            return response.data;

        } catch (error) {

            console.log(error);

            setError("Unable to load products. Please try again later.");

            return null;
        }
    };

    // Add Product
    const addProduct = async (product, farmerId, categoryId) => {

        try {

            if (!farmerId || !categoryId) {

                setError("Please select a category");

                return null;
            }

            const response = await API.post(
                `/product/save/${farmerId}/${categoryId}`,
                product
            );

            alert("Product added successfully");

            setError("");

            await getProducts();

            return response.data;

        } catch (error) {

            console.log(error);

            setError("Unable to add product. Please try again.");

            return null;
        }
    };

    // Update Product
    const updateProduct = async (id, updatedProduct, farmerId) => {

        try {

            if (!farmerId) {

                setError("Farmer login required");

                return null;
            }

            const response = await API.put(
                `/product/update/${id}/${farmerId}`,
                updatedProduct
            );

            alert("Product updated successfully");

            setError("");

            await getProducts();

            return response.data;

        } catch (error) {

            console.log(error);

            setError("Unable to update product. Please try again.");

            return null;
        }
    };

    // Delete Product
    const deleteProduct = async (id, farmerId) => {

        try {

            if (!farmerId) {

                setError("Farmer login required");

                return null;
            }

            const response = await API.delete(
                `/product/delete/${id}/${farmerId}`
            );

            alert("Product deleted successfully");

            setError("");

            await getProducts();

            return response.data;

        } catch (error) {

            console.log(error);

            setError("Unable to delete product. Please try again.");

            return null;
        }
    };

    // Add To Cart
    const addToCart = (product, customerId) => {

        if (!customerId) {

            alert("Please login as a customer or Farmer to add products to cart.");

            return;
        }

        // Get Product ID
        const productId =
            product?.productid ??
            product?.id ??
            product?.productId;

        console.log("PRODUCT RECEIVED:", product);
        console.log("PRODUCT ID:", productId);

        // Validate Product ID
        if (productId == null) {

            alert("Product ID is missing. Please select the product again");

            return;
        }

        const normalizedProduct = {
            ...product,
            productid: productId
        };

        const customerCart = JSON.parse(
            localStorage.getItem(`customerCart_${customerId}`)
        ) || [];

        const existingProduct = customerCart.find(
            (item) => String(item.productid) === String(productId)
        );

        let updatedCart;

        if (existingProduct) {

            updatedCart = customerCart.map((item) =>
                String(item.productid) === String(productId)
                    ? {
                        ...item,
                        cartQuantity: (Number(item.cartQuantity) || 1) + 1
                    }
                    : item
            );

        } else {

            updatedCart = [
                ...customerCart,
                {
                    ...normalizedProduct,
                    cartQuantity: 1
                }
            ];

        }

        saveCart(customerId, updatedCart);

        alert("Product added to cart successfully!");
    };

    // Remove From Cart
    const removeFromCart = (id, customerId) => {

        if (!customerId) {
            return;
        }

        const customerCart = JSON.parse(
            localStorage.getItem(`customerCart_${customerId}`)
        ) || [];

        const updatedCart = customerCart.filter(
            (item) => String(item.productid) !== String(id)
        );

        saveCart(customerId, updatedCart);
    };

    // Update Cart Quantity
    const updateCartQuantity = (id, quantity, customerId) => {

        if (!customerId) {
            return;
        }

        const customerCart = JSON.parse(
            localStorage.getItem(`customerCart_${customerId}`)
        ) || [];

        const updatedCart = customerCart.map((item) =>
            String(item.productid) === String(id)
                ? {
                    ...item,
                    cartQuantity: Math.max(1, Number(quantity) || 1)
                }
                : item
        );

        saveCart(customerId, updatedCart);
    };

    // Clear Cart
    const clearCart = (customerId) => {

        if (!customerId) {
            return;
        }

        localStorage.removeItem(`customerCart_${customerId}`);

        setCart([]);
    };

    return (

        <ProductContext.Provider
            value={{
                products,
                error,
                cart,
                getProducts,
                addProduct,
                updateProduct,
                deleteProduct,
                addToCart,
                removeFromCart,
                updateCartQuantity,
                loadCart,
                clearCart
            }}
        >

            {children}

        </ProductContext.Provider>

    );
}
