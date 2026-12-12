import "./CSS/CategoryCard.css";
import { useNavigate } from "react-router-dom";

export default function CategoryCard(props) {

    const navigate = useNavigate();

    return (
        <div className="category-card">

            <img
                src={props.image}
                alt={props.name}
            />

            <div className="category-info">

                <h3>{props.name}</h3>

                <p>{props.description}</p>

                <button
                    onClick={() => navigate(`/products?category=${props.id}`)}
                >
                    Explore
                </button>

            </div>

        </div>
    );
}