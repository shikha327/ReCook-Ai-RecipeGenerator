import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api.js";
import "./RecipeResult.css";

function RecipeDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const fetchRecipe = async () => {
            setLoading(true);
            setError("");
            try {
                const response = await api.get(`/recipes/${id}`);
                setRecipe(response.data.data);
            } catch (err) {
                setError(err.response?.data?.message || "Could not load this recipe.");
            } finally {
                setLoading(false);
            }
        };

        fetchRecipe();
    }, [id]);

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await api.delete(`/recipes/${id}`);
            navigate("/saved-recipes");
        } catch (err) {
            setError(err.response?.data?.message || "Could not delete this recipe.");
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="page-container page-container-md">
                <div className="loading-block">
                    <span className="spinner spinner-lg spinner-accent" />
                    <p>Loading recipe...</p>
                </div>
            </div>
        );
    }

    if (error && !recipe) {
        return (
            <div className="page-container page-container-md">
                <div className="alert alert-error">{error}</div>
                <Link to="/saved-recipes" className="btn-primary">
                    Back to Saved Recipes
                </Link>
            </div>
        );
    }

    if (!recipe) return null;

    return (
        <div className="page-container page-container-md">
            <Link to="/saved-recipes" className="back-link">
                ← Back to Saved
            </Link>

            <div className="result-card">
                <h2 className="result-title">{recipe.recipeTitle}</h2>
                <p className="result-desc">{recipe.recipeDescription}</p>

                <div className="badge-row">
                    {recipe.preparationTime !== undefined && (
                        <span className="badge-pill badge-accent">⏱ {recipe.preparationTime} min prep</span>
                    )}
                    {recipe.cookingTime !== undefined && (
                        <span className="badge-pill badge-secondary">🍳 {recipe.cookingTime} min cook</span>
                    )}
                    {recipe.difficulty && <span className="badge-pill badge-primary">{recipe.difficulty}</span>}
                    {!!recipe.calories && <span className="badge-pill badge-muted">{recipe.calories} Calories</span>}
                </div>

                <div className="result-section">
                    <h3 className="result-section-title">Ingredients</h3>
                    <ul className="ingredient-list checkable">
                        {recipe.ingredients?.map((ingredient, index) => (
                            <li key={index}>
                                <input type="checkbox" className="ingredient-checkbox" />
                                {ingredient.quantity && <strong>{ingredient.quantity} </strong>}
                                {ingredient.name}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="result-section">
                    <h3 className="result-section-title">Step-by-Step Instructions</h3>
                    <ol className="step-list">
                        {recipe.steps?.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <div className="action-row">
                    <button type="button" className="btn-outline" onClick={() => window.print()}>
                        Print Recipe
                    </button>
                    <button type="button" className="btn-danger" onClick={handleDelete} disabled={deleting}>
                        {deleting ? <span className="spinner" /> : "Delete Recipe"}
                    </button>
                    <Link to="/saved-recipes" className="btn-secondary">
                        Back to Recipes
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default RecipeDetails;
