import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import api, { backendOrigin } from "../../services/api.js";
import "./Profile.css";

function Profile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [uploading, setUploading] = useState(false);
    const [removing, setRemoving] = useState(false);
    const fileInputRef = useRef(null);

    const fetchProfile = async () => {
        setLoading(true);
        setError("");
        try {
            const response = await api.get("/profile");
            setProfile(response.data.data);
        } catch (err) {
            setError(err.response?.data?.message || "Could not load your profile.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleImageSelected = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        setError("");
        try {
            const formData = new FormData();
            formData.append("image", file);
            const response = await api.post("/profile/image", formData);
            setProfile((prev) => ({ ...prev, profileImage: response.data.data.profileImage }));
        } catch (err) {
            setError(err.response?.data?.message || "Could not upload the image.");
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleRemoveImage = async () => {
        setRemoving(true);
        setError("");
        try {
            await api.delete("/profile/image");
            setProfile((prev) => ({ ...prev, profileImage: null }));
        } catch (err) {
            setError(err.response?.data?.message || "Could not remove the image.");
        } finally {
            setRemoving(false);
        }
    };

    if (loading) {
        return (
            <div className="page-container page-container-sm">
                <div className="loading-block">
                    <span className="spinner spinner-lg spinner-accent" />
                    <p>Loading your profile...</p>
                </div>
            </div>
        );
    }

    if (error && !profile) {
        return (
            <div className="page-container page-container-sm">
                <div className="alert alert-error">{error}</div>
            </div>
        );
    }

    if (!profile) return null;

    return (
        <div className="page-container page-container-sm">
            <div className="card-panel profile-card">
                <div className="profile-avatar">
                    {profile.profileImage ? (
                        <img src={`${backendOrigin}${profile.profileImage}`} alt="Profile" className="profile-avatar-img" />
                    ) : (
                        <span className="profile-avatar-placeholder">👤</span>
                    )}
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                {profile.profileImage ? (
                    <button type="button" className="btn-outline btn-block profile-image-btn" onClick={handleRemoveImage} disabled={removing}>
                        {removing ? <span className="spinner" /> : "Remove Profile Photo"}
                    </button>
                ) : (
                    <>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="profile-file-input"
                            onChange={handleImageSelected}
                        />
                        <button
                            type="button"
                            className="btn-primary btn-block profile-image-btn"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={uploading}
                        >
                            {uploading ? <span className="spinner" /> : "Upload Profile Photo"}
                        </button>
                    </>
                )}

                <h2 className="profile-name">{profile.name}</h2>
                <p className="profile-email">{profile.email}</p>

                <div className="profile-stats">
                    <div className="profile-stat-card">
                        <p className="profile-stat-value profile-stat-accent">{profile.savedRecipeCount}</p>
                        <p className="profile-stat-label">Saved Recipes</p>
                    </div>
                    <div className="profile-stat-card">
                        <p className="profile-stat-value profile-stat-secondary">{profile.generatedRecipeCount}</p>
                        <p className="profile-stat-label">Generated</p>
                    </div>
                </div>

                <Link to="/saved-recipes" className="btn-secondary btn-block">
                    View My Recipes
                </Link>
            </div>
        </div>
    );
}

export default Profile;
