import "./About.css";

function About() {
    return (
        <div className="page-container page-container-md">
            <h2 className="page-title">About ReCook</h2>
            <p className="about-mission">
                We built ReCook to make everyday cooking simpler, smarter, and a little more fun — one photo at a
                time.
            </p>

            <div className="about-grid">
                <div className="about-card">
                    <h3 className="about-card-title-accent">Our Mission</h3>
                    <p>
                        To reduce food waste by helping people create delicious meals from whatever ingredients they
                        have at hand.
                    </p>
                </div>
                <div className="about-card">
                    <h3 className="about-card-title-secondary">Our Vision</h3>
                    <p>
                        A world where no ingredient goes to waste and everyone can enjoy home-cooked meals with AI
                        assistance.
                    </p>
                </div>
            </div>

            <div className="about-img-wrap">
                <img
                    className="about-img"
                    loading="lazy"
                    src="https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=700"
                    alt="Chef preparing ingredients in a kitchen"
                />
            </div>
        </div>
    );
}

export default About;
