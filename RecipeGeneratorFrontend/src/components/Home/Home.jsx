import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import "./Home.css";

const steps = [
    { icon: "📷", label: "Upload a photo", tint: "tint-accent" },
    { icon: "🔍", label: "AI detects ingredients", tint: "tint-secondary" },
    { icon: "✏️", label: "Edit ingredient list", tint: "tint-primary" },
    { icon: "👨‍🍳", label: "Recipe generated", tint: "tint-accent" },
    { icon: "🔖", label: "Save & cook", tint: "tint-secondary" }
];

const features = [
    {
        icon: "🔍",
        tint: "tint-accent",
        title: "Smart Ingredient Detection",
        desc: "Our AI recognizes ingredients from a single photo with remarkable accuracy."
    },
    {
        icon: "👨‍🍳",
        tint: "tint-secondary",
        title: "Personalized Recipes",
        desc: "Get recipes tailored to exactly what you have on hand — no extra shopping needed."
    },
    {
        icon: "✏️",
        tint: "tint-primary",
        title: "Editable Ingredient Lists",
        desc: "Add or remove ingredients before generating to fine-tune your results."
    },
    {
        icon: "🔖",
        tint: "tint-accent",
        title: "Save Your Favorites",
        desc: "Bookmark recipes you love and revisit them anytime from My Recipes."
    },
    {
        icon: "⚡",
        tint: "tint-secondary",
        title: "Instant Results",
        desc: "From photo to full recipe in seconds, powered by fast AI inference."
    },
    {
        icon: "🌿",
        tint: "tint-primary",
        title: "Reduce Food Waste",
        desc: "Use up what you already have instead of letting ingredients go to waste."
    }
];

function Home() {
    const { isAuthenticated } = useAuth();
    const ctaLink = isAuthenticated ? "/detect-ingredients" : "/signup";

    return (
        <div>
            <section className="hero-section">
                <div className="hero-text">
                    <h1 className="hero-title">Turn Your Ingredients Into Delicious Recipes with AI</h1>
                    <p className="hero-subtitle">
                        Snap a photo of what's in your fridge and let ReCook instantly detect your ingredients and
                        craft a personalized recipe just for you.
                    </p>
                    <div className="hero-actions">
                        <Link to={ctaLink} className="btn-primary">
                            Generate a Recipe
                        </Link>
                        <Link to="/about" className="btn-outline">
                            Learn More
                        </Link>
                    </div>
                </div>
                <div className="hero-image-wrap">
                    <img
                        className="hero-image"
                        loading="lazy"
                        src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800"
                        alt="Fresh ingredients ready for cooking"
                    />
                </div>
            </section>

            <section className="workflow-section">
                <h2 className="section-heading">How It Works</h2>
                <div className="workflow-row">
                    {steps.map((step, index) => (
                        <div className="workflow-step-wrap" key={step.label}>
                            <div className="workflow-step">
                                <div className={`workflow-icon-circle ${step.tint}`}>{step.icon}</div>
                                <p className="workflow-step-label">{step.label}</p>
                            </div>
                            {index < steps.length - 1 && <span className="workflow-arrow">→</span>}
                        </div>
                    ))}
                </div>
            </section>

            <section className="features-section">
                <h2 className="section-heading">Why You'll Love ReCook</h2>
                <div className="features-grid">
                    {features.map((feature) => (
                        <div className="feature-card" key={feature.title}>
                            <div className={`feature-icon-circle ${feature.tint}`}>{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Home;
