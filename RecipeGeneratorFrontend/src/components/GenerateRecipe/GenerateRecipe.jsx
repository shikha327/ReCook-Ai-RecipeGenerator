import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../../services/api.js";
import "../RecipeDetail/RecipeResult.css"

function GenerateRecipe() {
    const location = useLocation();
    const navigate = useNavigate();
    const ingredients = location.state?.ingredients;

    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        if (!ingredients || ingredients.length === 0) return;

        const generate = async () => {
            setLoading(true);
            setError("");
            try {
                const response = await api.post("/recipes/generate", { ingredients });
                setRecipe(response.data.data);
            } catch (err) {
                setError(err.response?.data?.message || "Could not generate a recipe. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        generate();
        // only run once, when the page first loads with a set of ingredients
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSave = async () => {
        setSaving(true);
        setError("");
        try {
            const response = await api.post("/recipes/save", recipe);
            const savedRecipe = response.data.data;
            setSaved(true);
            navigate(`/recipe/${savedRecipe._id}`);
        } catch (err) {
            setError(err.response?.data?.message || "Could not save the recipe. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    if (!ingredients || ingredients.length === 0) {
        return (
            <div className="page-container page-container-md">
                <div className="empty-state card-panel">
                    <h3>No ingredients to generate from</h3>
                    <p>Start by uploading a photo of your ingredients.</p>
                    <Link to="/detect-ingredients" className="btn-primary">
                        Upload Ingredients
                    </Link>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="page-container page-container-md">
                <div className="loading-block">
                    <span className="spinner spinner-lg spinner-accent" />
                    <p>Generating your recipe...</p>
                </div>
            </div>
        );
    }

    if (error && !recipe) {
        return (
            <div className="page-container page-container-md">
                <div className="alert alert-error">{error}</div>
                <Link to="/detect-ingredients" className="btn-primary">
                    Try Again
                </Link>
            </div>
        );
    }

    if (!recipe) return null;

    return (
        <div className="page-container page-container-md">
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
                    <ul className="ingredient-list">
                        {recipe.ingredients?.map((ingredient, index) => (
                            <li key={index}>
                                {ingredient.quantity && <strong>{ingredient.quantity} </strong>}
                                {ingredient.name}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="result-section">
                    <h3 className="result-section-title">Instructions</h3>
                    <ol className="step-list">
                        {recipe.steps?.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <div className="action-row">
                    <button type="button" className="btn-primary" onClick={handleSave} disabled={saving || saved}>
                        {saving ? <span className="spinner" /> : saved ? "Saved" : "Save Recipe"}
                    </button>
                    <Link to="/detect-ingredients" className="btn-secondary">
                        Generate Another
                    </Link>
                    <button type="button" className="btn-outline" onClick={() => window.print()}>
                        Print Recipe
                    </button>
                </div>
            </div>
        </div>
    );
}

export default GenerateRecipe;
