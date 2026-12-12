import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./CSS/Products.css";
import ProductCard from "../Components/ProductCard";
import useProducts from "../Hooks/useProducts";

export default function Products() {

    const { products, getProducts, error } = useProducts();

    const [search, setSearch] = useState("");

    const [searchParams] = useSearchParams();

    const categoryId = searchParams.get("category");

    useEffect(() => {
        getProducts();
    }, []);

    // Filter Products By Category And Search
    const filteredProducts = products.filter((product) => {

        const matchesSearch = product.productname
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory = categoryId
            ? product.category?.categoryid === Number(categoryId)
            : true;

        return matchesSearch && matchesCategory;

    });

    return (
        <>
            <section className="products-page">

                <div className="products-heading">

                    <h1>
                        {categoryId ? "Category Products" : "Our Products"}
                    </h1>

                    <p>Fresh products directly from farmers</p>

                </div>

                <div className="products-search">

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                {error && <p>{error}</p>}

                <div className="products-container">

                    {filteredProducts.length > 0 ? (

                        filteredProducts.map((product) => {

                            const productId =
                                product.productid ??
                                product.productId ??
                                product.id;

                            console.log("PRODUCT FROM BACKEND:", product);
                            console.log("PRODUCT ID:", productId);

                            return (

                                <ProductCard
                                    key={productId}
                                    id={productId}
                                    productid={productId}
                                    name={product.productname}
                                    description={product.description}
                                    price={product.price}
                                    quantity={product.quantity}
                                    image={product.image}
                                />

                            );

                        })

                    ) : (

                        !error && (

                            <h3 className="no-products">
                                No Products Found
                            </h3>

                        )

                    )}

                </div>

            </section>
        </>
    );
}