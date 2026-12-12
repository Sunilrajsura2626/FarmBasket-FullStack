import { useEffect } from "react";
import "./CSS/Home.css";
import { useNavigate } from "react-router-dom";
import ProductCard from "../Components/ProductCard";
import useProducts from "../Hooks/useProducts";

export default function Home() {

    const navigate = useNavigate();

    const { products, getProducts, error } = useProducts();

    useEffect(() => {
        getProducts();
    }, []);

    const featuredProducts = products.slice(0, 4);

    return (
        <>

            <section className="hero">

                <div className="hero-content">

                    <h1>Fresh Food, Directly From Farmers</h1>

                    <p>
                        Buy fresh vegetables and fruits directly from
                        farmers at affordable prices.
                    </p>

                    <button onClick={() => navigate("/products")}>
                        Shop Now
                    </button>

                </div>

            </section>

            <section className="home-products">

                <h2>Featured Products</h2>

                {error && <p>{error}</p>}

                <div className="product-container">

                    {featuredProducts.length > 0 ? (

                        featuredProducts.map((product) => (

                            <ProductCard
                                key={product.productid}
                                id={product.productid}
                                name={product.productname}
                                description={product.description}
                                price={product.price}
                                quantity={product.quantity}
                                image={product.image}
                            />

                        ))

                    ) : (

                        !error && <h3>No Featured Products Available</h3>

                    )}

                </div>

            </section>

        </>
    );
}