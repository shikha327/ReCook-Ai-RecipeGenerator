import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api.js";
import "./DetectIngredients.css";

function DetectIngredients() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [ingredients, setIngredients] = useState(null);
    const [newIngredient, setNewIngredient] = useState("");
    const [detecting, setDetecting] = useState(false);
    const [error, setError] = useState("");
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setIngredients(null);
        setError("");
    };

    const handleChangeImage = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        setIngredients(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const handleDetect = async () => {
        if (!selectedFile) return;
        setError("");
        setDetecting(true);

        try {
            const formData = new FormData();
            formData.append("image", selectedFile);

            const response = await api.post("/recipes/detect-ingredients", formData);
            const detected = response.data.data || [];

            if (detected.length === 0) {
                setError("No ingredients were detected in that image. Try a clearer photo.");
            }
            setIngredients(detected);
        } catch (err) {
            setError(err.response?.data?.message || "Could not detect ingredients. Please try again.");
        } finally {
            setDetecting(false);
        }
    };

    const handleIngredientChange = (index, value) => {
        setIngredients((prev) => prev.map((item, i) => (i === index ? value : item)));
    };

    const handleRemoveIngredient = (index) => {
        setIngredients((prev) => prev.filter((_, i) => i !== index));
    };

    const handleAddIngredient = () => {
        const trimmed = newIngredient.trim();
        if (!trimmed) return;
        setIngredients((prev) => [...(prev || []), trimmed]);
        setNewIngredient("");
    };

    const handleGenerate = () => {
        navigate("/generate-recipe", { state: { ingredients } });
    };

    return (
        <div className="page-container page-container-md">
            <h2 className="page-title">Upload Your Ingredients</h2>
            <p className="page-subtitle">Take a photo or upload an image of your ingredients to get started.</p>

            <div className="card-panel">
                {!previewUrl ? (
                    <label className="upload-zone">
                        <span className="upload-zone-icon">📷</span>
                        <p className="upload-zone-text">Upload Your Ingredient Image</p>
                        <p className="upload-zone-subtext">Click below to choose an image</p>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="upload-zone-input"
                            onChange={handleFileChange}
                        />
                        <span className="btn-primary upload-zone-button">Choose Image</span>
                        <p className="upload-zone-hint">Supports JPG, PNG, WEBP</p>
                    </label>
                ) : (
                    <div className="image-preview-block">
                        <img src={previewUrl} alt="Selected ingredients" className="image-preview" />

                        <div className="image-preview-actions">
                            <button type="button" className="btn-outline" onClick={handleChangeImage}>
                                Change Image
                            </button>
                            {!ingredients && (
                                <button type="button" className="btn-primary" onClick={handleDetect} disabled={detecting}>
                                    {detecting ? (
                                        <>
                                            <span className="spinner" /> Detecting...
                                        </>
                                    ) : (
                                        "Detect Ingredients"
                                    )}
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {error && <div className="alert alert-error detect-alert">{error}</div>}

                {ingredients && ingredients.length > 0 && (
                    <div className="ingredients-review">
                        <h3 className="ingredients-review-title">Detected Ingredients</h3>
                        <p className="ingredients-review-hint">Review, edit, or remove items before generating your recipe.</p>

                        <div className="ingredient-edit-list">
                            {ingredients.map((ingredient, index) => (
                                <div className="ingredient-edit-row" key={index}>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={ingredient}
                                        onChange={(e) => handleIngredientChange(index, e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="ingredient-remove-btn"
                                        onClick={() => handleRemoveIngredient(index)}
                                        aria-label={`Remove ${ingredient}`}
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="ingredient-add-row">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Add another ingredient"
                                value={newIngredient}
                                onChange={(e) => setNewIngredient(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        handleAddIngredient();
                                    }
                                }}
                            />
                            <button type="button" className="btn-outline" onClick={handleAddIngredient}>
                                Add
                            </button>
                        </div>

                        <button
                            type="button"
                            className="btn-primary btn-block generate-btn"
                            onClick={handleGenerate}
                            disabled={ingredients.length === 0}
                        >
                            Generate Recipe
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default DetectIngredients;
