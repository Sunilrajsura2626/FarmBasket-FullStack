import { useContext, useEffect } from "react";
import "./CSS/Categories.css";
import CategoryCard from "../Components/CategoryCard";
import { CategoryContext } from "../Context/CategoryContext";

export default function Categories() {

    const { categories, getCategories, error } = useContext(CategoryContext);

    useEffect(() => {
        getCategories();
    }, []);

    return (
        <>
            <section className="categories-page">

                <div className="categories-heading">

                    <h1>Explore Our Categories</h1>

                    <p>Choose fresh products from our categories</p>

                </div>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <div className="categories-container">

                    {categories.length > 0 ? (

                        categories.map((category) => (

                            <CategoryCard
                                key={category.categoryid}
                                id={category.categoryid}
                                name={category.categoryname}
                                description={category.description}
                                image={category.image}
                            />

                        ))

                    ) : (

                        <p>No Categories Available</p>

                    )}

                </div>

            </section>
        </>
    );
}