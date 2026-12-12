import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App.jsx";

import AuthProvider from "./Context/AuthContext.jsx";
import CartProvider from "./Context/CartContext.jsx";
import ProductProvider from "./Context/ProductContext.jsx";
import CategoryProvider from "./Context/CategoryContext.jsx";
import FarmerProvider from "./Context/FarmerContext.jsx";

createRoot(document.getElementById("root")).render(

    <StrictMode>

        <BrowserRouter>

            <AuthProvider>

                <CartProvider>

                    <ProductProvider>

                        <CategoryProvider>

                            <FarmerProvider>

                                <App />

                            </FarmerProvider>

                        </CategoryProvider>

                    </ProductProvider>

                </CartProvider>

            </AuthProvider>

        </BrowserRouter>

    </StrictMode>

);
