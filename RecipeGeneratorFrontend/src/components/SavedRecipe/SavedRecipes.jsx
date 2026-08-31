import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api.js";
import RecipeCard from "../RecipeCard/RecipeCard.jsx";
import "./SavedRecipes.css";

function SavedRecipes() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchRecipes = async () => {
            setLoading(true);
            setError("");
            try {
                const response = await api.get("/recipes");
                setRecipes(response.data.data || []);
            } catch (err) {
                setError(err.response?.data?.message || "Could not load your saved recipes.");
            } finally {
                setLoading(false);
            }
        };

        fetchRecipes();
    }, []);

    const handleDelete = async (id) => {
        try {
            await api.delete(`/recipes/${id}`);
            setRecipes((prev) => prev.filter((recipe) => recipe._id !== id));
        } catch (err) {
            setError(err.response?.data?.message || "Could not delete this recipe.");
        }
    };

    return (
        <div className="page-container">
            <h2 className="page-title">My Saved Recipes</h2>
            <p className="page-subtitle">All the recipes you've generated and saved so far.</p>

            {error && <div className="alert alert-error">{error}</div>}

            {loading ? (
                <div className="loading-block">
                    <span className="spinner spinner-lg spinner-accent" />
                    <p>Loading your recipes...</p>
                </div>
            ) : recipes.length === 0 ? (
                <div className="empty-state card-panel">
                    <h3>No saved recipes yet</h3>
                    <p>Generate your first recipe from a photo of your ingredients.</p>
                    <Link to="/detect-ingredients" className="btn-primary">
                        Generate a Recipe
                    </Link>
                </div>
            ) : (
                <div className="saved-recipes-grid">
                    {recipes.map((recipe) => (
                        <RecipeCard key={recipe._id} recipe={recipe} onDelete={handleDelete} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default SavedRecipes;
