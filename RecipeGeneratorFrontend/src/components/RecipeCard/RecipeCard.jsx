import { Link } from "react-router-dom";
import "./RecipeCard.css";

function RecipeCard({ recipe, onDelete }) {
    const { _id, recipeTitle, recipeDescription, cookingTime, difficulty, calories } = recipe;

    return (
        <div className="recipe-card">
            <div className="recipe-card-body">
                <h3 className="recipe-card-title">{recipeTitle}</h3>

                {recipeDescription && <p className="recipe-card-desc">{recipeDescription}</p>}

                <div className="recipe-card-tags">
                    {cookingTime !== undefined && cookingTime !== null && (
                        <span className="badge-pill badge-accent">⏱ {cookingTime} min</span>
                    )}
                    {difficulty && <span className="badge-pill badge-secondary">{difficulty}</span>}
                    {calories !== undefined && calories !== null && calories !== 0 && (
                        <span className="badge-pill badge-muted">{calories} cal</span>
                    )}
                </div>

                <div className="recipe-card-actions">
                    <Link to={`/recipe/${_id}`} className="btn-secondary btn-block">
                        View Recipe
                    </Link>

                    {onDelete && (
                        <button type="button" className="btn-danger" onClick={() => onDelete(_id)}>
                            Delete
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default RecipeCard;
