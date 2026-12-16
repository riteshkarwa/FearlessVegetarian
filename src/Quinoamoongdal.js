import React, { Component } from "react";
import Image from 'react-bootstrap/Image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-regular-svg-icons';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { faLeaf, faCarrot, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import RecipeSchema from "./RecipeSchema";

class Quinoamoongdal extends Component {
    render() {
        return (
            <div className="recipe-page">
                <RecipeSchema
                    name="Quinoa Moong Dal Khichdi"
                    description="Healthy Quinoa Moong Dal Khichdi made with quinoa, yellow moong dal, vegetables, and Indian spices. A protein-rich, gluten-free one-pot vegetarian meal."
                    image="https://fearlessvegetarian.netlify.app/quinoamoongdal.jpg"
                    url="https://fearlessvegetarian.netlify.app/quinoamoongdal"
                    prepTime="PT15M"
                    cookTime="PT45M"
                    totalTime="PT60M"
                    recipeYield="2 Servings"
                    recipeCategory="Main Course"
                    recipeCuisine="Indian"
                    keywords="quinoa khichdi, moong dal khichdi, quinoa recipes, healthy Indian recipes"

                    video="https://www.youtube.com/watch?v=8pqdHWd3Pys"

                    ingredients={[
                        "1/2 cup quinoa",
                        "1/2 cup yellow moong dal",
                        "1/2 cup green moong dal",
                        "1 onion",
                        "1 tomato",
                        "1 green chili",
                        "2 garlic cloves",
                        "1/2 teaspoon cumin seeds",
                        "1/2 teaspoon turmeric",
                        "1/2 teaspoon coriander powder",
                        "2 tablespoons ghee or oil",
                        "Salt",
                        "Fresh coriander"
                    ]}

                    instructions={[
                        "Wash quinoa and lentils.",
                        "Soak for 20 minutes.",
                        "Pressure cook quinoa and lentils.",
                        "Prepare onion tomato tempering.",
                        "Add vegetables and spices.",
                        "Combine everything.",
                        "Simmer for 5 minutes.",
                        "Garnish with cilantro."
                    ]}

                    nutrition={{
                        calories: "310 calories",
                        proteinContent: "15 g",
                        carbohydrateContent: "42 g",
                        fatContent: "8 g"
                    }}
                />
                <Helmet>
                    <meta charSet="utf-8" />
                    <title>Quinoa Moong Dal Khichdi Recipe | Healthy High-Protein Indian One-Pot Meal</title>
                    <link rel="canonical" href="https://fearlessvegetarian.netlify.app/quinoamoongdal" />
                    <meta
                        name="description"
                        content="Learn how to make Quinoa Moong Dal Khichdi with quinoa, yellow moong dal, vegetables, 
                        and Indian spices. This healthy, protein-rich, gluten-free one-pot vegetarian meal is perfect for lunch or dinner."
                    />
                    <meta
                        name="keywords"
                        content="quinoa moong dal khichdi, quinoa khichdi recipe, healthy Indian khichdi, moong dal quinoa recipe, 
                        vegetarian protein meal, Indian comfort food, gluten free khichdi, Recipes, cooking, cooking tutorial, Fearless Vegetarian, Vegan"
                    />
                    <meta property="og:title" content="Quinoa Moong Dal Khichdi Recipe: Healthy & Comforting One-Pot Meal" />
                    <meta property="og:type" content="website" />
                    <meta property="og:url" content="https://fearlessvegetarian.netlify.app/quinoamoongdal" />
                    <meta property="og:image" content="https://fearlessvegetarian.netlify.app/quinoamoongdal.jpg" />
                    <meta property="og:type" content="article" />
                    <meta name="robots" content="index, follow" />
                    <meta property="article:author" content="Fearless Vegetarian" />
                    <meta property="article:section" content="Recipes" />
                    <meta property="og:description" content="Learn how to make Quinoa Moong Dal Khichdi—a wholesome, protein-rich, and comforting Indian dish made with quinoa, yellow moong dal, 
                    spices, and vegetables. Perfect for a light lunch or dinner" />
                </Helmet>
                <h1>
                    Quinoa Moong Dal Khichdi (Healthy High-Protein Indian One-Pot Meal)
                </h1>
                <p className="lead recipe-description">
                    Quinoa Moong Dal Khichdi is a healthy twist on traditional Indian khichdi.
                    Made with protein-rich quinoa, yellow moong dal, vegetables, and aromatic
                    Indian spices, this comforting one-pot meal is naturally gluten-free,
                    easy to digest, and perfect for lunch or dinner.
                </p>
                <h2>Health Benefits</h2>

                <p className="lead recipe-description">
                    Quinoa is a complete protein packed with essential amino acids, while
                    moong dal provides fiber, plant protein, and important vitamins.
                    Combined together, they create a wholesome meal that's filling,
                    nutritious, and easy on digestion.
                </p>
                <h2>Serving Suggestions</h2>

                <p className="lead recipe-description">
                    Serve Quinoa Moong Dal Khichdi with:
                </p>

                <ul className="custom-list">

                    <li>
                        <FontAwesomeIcon icon={faLeaf} className="bullet-icon" />
                        Plain yogurt
                    </li>

                    <li>
                        <FontAwesomeIcon icon={faLeaf} className="bullet-icon" />
                        Pickle
                    </li>

                    <li>
                        <FontAwesomeIcon icon={faLeaf} className="bullet-icon" />
                        Papad
                    </li>

                    <li>
                        <FontAwesomeIcon icon={faLeaf} className="bullet-icon" />
                        Fresh cucumber salad
                    </li>

                    <li>
                        <FontAwesomeIcon icon={faLeaf} className="bullet-icon" />
                        A drizzle of ghee
                    </li>

                </ul>
                {/* Recipe Information */}
                <div className="recipe-time-info">

                    <div className="recipe-time-item">
                        <span className="material-symbols-outlined">
                            restaurant_menu
                        </span>
                        <strong className="recipe-time-value">2</strong>
                        <span className="recipe-time-label">Servings</span>
                    </div>

                    <div className="recipe-time-item">
                        <FontAwesomeIcon icon={faClock} />
                        <strong className="recipe-time-value">60 min</strong>
                        <span className="recipe-time-label">Total Cooking Time</span>
                    </div>
                </div>
                <div className="ingredients"><h3>Ingredients</h3>
                    <ul className="ingredient-list">
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/2 cup quinoa</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/2 cup yellow moong dal</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/2 cup green moong dal</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 small onion (chopped)</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 small tomato (chopped)</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 green chili (slit)</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1–2 garlic cloves (chopped)</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/2 tsp cumin seeds</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/2 tsp turmeric powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/2 tsp coriander powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1–2 tbsp ghee or oil</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />Salt to taste</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />Fresh coriander leaves for garnish</li>
                    </ul>
                </div>
                <div className="ingredients"><h3>Instructions</h3>
                    <ol>
                        <li>Rinse and soak: Wash quinoa and moong dal thoroughly. Soak for 15–20 minutes, then drain.</li>
                        <li>Pressure cook quinoa and dal: Add quinoa, moong dal, salt, turmeric, and 2.5–3 cups water to a pressure cooker.</li>
                        <li>Cook for 2–3 whistles (or until both are soft and mushy). Set aside.</li>
                        <li>Prepare tempering: Heat ghee or oil in a pressure cooker or heavy pot.</li>
                        <li>Add cumin seeds, let them splutter.</li>
                        <li>Add onion, ginger, garlic, and green chili. Sauté until golden.</li>
                        <li>Add chopped tomato, carrot, beans, and peas.</li>
                        <li>Stir in coriander powder and cook until veggies soften.</li>
                        <li>Add the cooked quinoa-dal mixture into the pan with the vegetables and tempering.
                        </li>
                        <li>Mix well and simmer for 2–3 minutes. Adjust consistency with hot water if needed</li>
                        <li>Garnish with fresh coriander and a drizzle of ghee.</li>
                    </ol>
                </div>
                <h2>Final Product</h2>
                <Image
                    src="/quinoamoongdal.jpg"
                    alt="Quinoa Moong Dal Khichdi served in a bowl"
                    fluid
                    rounded
                    thumbnail
                    loading="lazy"
                    className="recipe-image"
                />

                {/* Preparation Video */}
                <section className="preparation-video">
                    <h2>Quinoa Moong Dal Khichdi Preparation Video</h2>

                    <div className="ratio ratio-1x1 video-container">
                        <iframe
                            src="https://www.youtube.com/embed/8pqdHWd3Pys"
                            title="How to Make Quinoa Moong Dal Khichdi - Traditional Indian Recipe"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>
                </section>

                {/* Related Vegetarian Recipes */}
                <section className="related-recipes">
                    <h2>Related Vegetarian Recipes</h2>

                    <p className="related-recipes-intro">
                        If you enjoyed this Quinoa Moong Dal Khichdi, you may also like these
                        healthy vegetarian recipes:
                    </p>

                    <Row className="g-4">

                        {/* Traditional Moong Dal Khichdi */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/khichdi.jpg"
                                    alt="Traditional Moong Dal Khichdi"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Traditional Moong Dal Khichdi
                                    </h3>
                                    <p className="recipe-card-description">
                                        A comforting one-pot Indian dish made with rice,
                                        moong dal, and aromatic spices.
                                    </p>
                                </div>

                                <Link to="/khichdi" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                        {/* Dal Makhani */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/dalmakhani.jpg"
                                    alt="Dal Makhani - Creamy Punjabi Lentils"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Dal Makhani – Creamy Punjabi Lentils
                                    </h3>
                                    <p className="recipe-card-description">
                                        A rich and creamy Punjabi lentil dish made with black
                                        lentils, kidney beans, and aromatic spices.
                                    </p>
                                </div>

                                <Link to="/dalmakhani" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                        {/* Masoor Dal */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/lentil.jpg"
                                    alt="Masoor Dal - Red Lentil Curry"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Masoor Dal (Red Lentil Curry)
                                    </h3>
                                    <p className="recipe-card-description">
                                        A simple and flavorful red lentil curry that's packed
                                        with plant-based protein and traditional Indian spices.
                                    </p>
                                </div>

                                <Link to="/lentil" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                        {/* Black Eyed Peas Curry */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/blackeyedbeans.jpg"
                                    alt="Black Eyed Peas Curry"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Black Eyed Peas Curry
                                    </h3>
                                    <p className="recipe-card-description">
                                        A hearty and flavorful curry made with black-eyed
                                        peas and aromatic Indian spices.
                                    </p>
                                </div>

                                <Link to="/blackeyedbeans" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                        {/* South Indian Upma */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/upma.jpg"
                                    alt="South Indian Upma"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        South Indian Upma
                                    </h3>
                                    <p className="recipe-card-description">
                                        A quick and wholesome South Indian breakfast made
                                        with semolina, vegetables, and aromatic spices.
                                    </p>
                                </div>

                                <Link to="/upma" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                    </Row>
                </section>
            </div>
        );
    }
}

export default Quinoamoongdal