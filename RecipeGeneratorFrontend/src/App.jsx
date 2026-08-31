import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx"
import Footer from "./components/Footer/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./components/Home/Home.jsx"
import About from "./components/About/About.jsx";
import SignIn from "./components/SignIn/SignIn.jsx";
import SignUp from "./components/SignUp/SignUp.jsx";
import DetectIngredients from "./components/DetectIngredients/DetectIngredients.jsx";
import GenerateRecipe from "./components/GenerateRecipe/GenerateRecipe.jsx";
import SavedRecipes from "./components/SavedRecipe/SavedRecipes.jsx";
import RecipeDetails from "./components/RecipeDetail/RecipeDetails.jsx";
import Profile from "./components/Profile/Profile.jsx";

function App() {
    return (
        <>
            <Navbar />

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signup" element={<SignUp />} />

                    <Route
                        path="/detect-ingredients"
                        element={
                            <ProtectedRoute>
                                <DetectIngredients />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/generate-recipe"
                        element={
                            <ProtectedRoute>
                                <GenerateRecipe />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/saved-recipes"
                        element={
                            <ProtectedRoute>
                                <SavedRecipes />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/recipe/:id"
                        element={
                            <ProtectedRoute>
                                <RecipeDetails />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>

            <Footer />
        </>
    );
}

export default App;
