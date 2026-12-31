import React, { Component } from "react";
import Image from "react-bootstrap/Image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { faArrowRight, faCarrot } from "@fortawesome/free-solid-svg-icons";
import RecipeSchema from "./RecipeSchema";

class Blackeyedbeans extends Component {
    render() {
        return (
            <div className="recipe-page">

                <RecipeSchema
                    name="Black Eyed Peas Curry (Lobia Masala)"
                    description="Make delicious Black Eyed Peas Curry (Lobia Masala), an Indian vegetarian curry prepared with black eyed beans, tomatoes, onions, potatoes, and aromatic spices."
                    image="https://fearlessvegetarian.netlify.app/blackeyedbeans.jpg"
                    url="https://fearlessvegetarian.netlify.app/blackeyedbeans/"
                    prepTime="PT8H"
                    cookTime="PT1H"
                    totalTime="PT9H"
                    recipeYield="1 serving"
                    recipeCategory="Main Course"
                    recipeCuisine="Indian"
                    keywords="black eyed peas curry, lobia masala recipe, Indian black eyed beans curry, black eyed peas Indian recipe, vegetarian bean curry, North Indian curry, lobia recipe, black eyed beans recipe"
                    ingredients={[
                        "2 cups black eyed beans",
                        "Olive oil",
                        "Cumin seeds",
                        "Mustard seeds",
                        "Ginger",
                        "Garlic",
                        "Red bell pepper",
                        "2 tomatoes",
                        "1 onion",
                        "5 cloves",
                        "Ginger powder",
                        "Onion powder",
                        "1 teaspoon coriander powder",
                        "Red chili powder",
                        "Turmeric powder",
                        "Curry powder",
                        "2 potatoes",
                        "Salt to taste",
                        "1/4 teaspoon Kitchen King spice",
                        "1 teaspoon garam masala",
                        "Amchoor powder"
                    ]}
                    instructions={[
                        "Soak 2 cups of black eyed beans in a pot with water. Cover the beans with a few inches of water.",
                        "Let the black eyed beans soak overnight.",
                        "Heat olive oil in a non-stick pan.",
                        "Add cumin seeds and mustard seeds to the oil and let them crackle.",
                        "Add ginger, garlic, red bell pepper, tomatoes, onion, and 5 cloves to a blender or food processor. Blend into a fine puree.",
                        "Add the puree to the pan with the heated oil.",
                        "Add ginger powder, onion powder, coriander powder, chili powder, turmeric powder, and curry powder.",
                        "Cover the pan and let the mixture cook for about 10 minutes.",
                        "Wash the soaked black eyed beans thoroughly with water and add them to the pan.",
                        "Cook the black eyed beans for about 30 minutes until they become soft. Stir regularly to mix them with the onion and tomato gravy.",
                        "Add salt to taste.",
                        "Add Kitchen King spice, garam masala powder, and amchoor powder.",
                        "Serve the black eyed peas curry with white rice."
                    ]}
                    video="https://www.youtube.com/embed/yiKLvJ7gBMw"
                />

                <Helmet>
                    <meta charSet="utf-8" />

                    <title>
                        Black Eyed Peas Curry (Lobia Masala) | Indian Vegetarian Recipe
                    </title>

                    <link
                        rel="canonical"
                        href="https://fearlessvegetarian.netlify.app/blackeyedbeans/"
                    />

                    <meta
                        name="description"
                        content="Make delicious Black Eyed Peas Curry (Lobia Masala) with potatoes, tomatoes, onions, and Indian spices. A hearty vegetarian curry served with rice or roti."
                    />

                    <meta
                        name="keywords"
                        content="black eyed peas curry, lobia masala recipe, Indian black eyed beans curry, black eyed peas Indian recipe, vegetarian bean curry, North Indian curry, lobia recipe, black eyed beans recipe, Indian vegetarian recipes, Fearless Vegetarian"
                    />

                    <meta name="robots" content="index, follow" />

                    <meta
                        property="og:title"
                        content="Black Eyed Peas Curry (Lobia Masala) | Fearless Vegetarian"
                    />

                    <meta property="og:type" content="website" />

                    <meta
                        property="og:url"
                        content="https://fearlessvegetarian.netlify.app/blackeyedbeans/"
                    />

                    <meta
                        property="og:image"
                        content="https://fearlessvegetarian.netlify.app/blackeyedbeans.jpg"
                    />

                    <meta
                        property="og:description"
                        content="Make delicious Black Eyed Peas Curry (Lobia Masala) with black eyed beans, potatoes, tomatoes, onions, and aromatic Indian spices."
                    />
                </Helmet>

                <h1>
                    Black Eyed Peas Curry (Lobia Masala) – Indian Vegetarian Curry
                </h1>

                <p>
                    This Black Eyed Peas Curry (Lobia Masala) is a hearty North Indian
                    dish made with black eyed beans, potatoes, onions, tomatoes, and
                    warming spices. It pairs perfectly with rice or roti.
                </p>

                <h2>Serving Suggestions</h2>

                <p>Serve Black Eyed Peas Curry with:</p>

                <ul className="serving-suggestions">
                    <li><FontAwesomeIcon icon={faArrowRight} /> Steamed Basmati Rice</li>
                    <li><FontAwesomeIcon icon={faArrowRight} /> Jeera Rice</li>
                    <li><FontAwesomeIcon icon={faArrowRight} /> Whole Wheat Roti</li>
                    <li><FontAwesomeIcon icon={faArrowRight} /> Garlic Naan</li>
                    <li><FontAwesomeIcon icon={faArrowRight} /> Fresh Cucumber Salad</li>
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
                        <strong className="recipe-time-value">8 hours</strong>
                        <span className="recipe-time-label">Soaking Time</span>
                    </div>

                    <div className="recipe-time-item">
                        <FontAwesomeIcon icon={faClock} />
                        <strong className="recipe-time-value">60 min</strong>
                        <span className="recipe-time-label">Cooking Time</span>
                    </div>

                    <div className="recipe-time-item">
                        <FontAwesomeIcon icon={faClock} />
                        <strong className="recipe-time-value">9 hours</strong>
                        <span className="recipe-time-label">Total Time</span>
                    </div>

                </div>

                {/* Ingredients */}
                <div className="ingredients">
                    <h2>Ingredients</h2>

                    <ul className="ingredient-list">
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> 2 cups black eyed beans</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Olive oil</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Cumin seeds</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Mustard seeds</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Ginger</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Garlic</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Red bell pepper</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> 2 tomatoes</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> 1 onion</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> 5 cloves</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Ginger powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Onion powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> 1 teaspoon coriander powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Red chili powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Turmeric powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Curry powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> 2 potatoes</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Salt to taste</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> 1/4 teaspoon Kitchen King spice</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> 1 teaspoon garam masala</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" /> Amchoor powder</li>
                    </ul>
                </div>

                {/* Instructions */}
                <div className="ingredients">
                    <h2>Instructions</h2>

                    <ol>
                        <li>
                            Soak 2 cups of black eyed beans in a pot with water.
                            Cover the beans with a few inches of water.
                        </li>
                        <li>Let the beans soak overnight.</li>
                        <li>Heat olive oil in a non-stick pan.</li>
                        <li>
                            Add cumin seeds and mustard seeds to the oil and let them crackle.
                        </li>
                        <li>
                            Add ginger, garlic, red bell pepper, tomatoes, onion, and
                            5 cloves to a blender or food processor. Blend into a fine puree.
                        </li>
                        <li>Add the puree to the pan with the heated oil.</li>
                        <li>
                            Add ginger powder, onion powder, coriander powder, chili
                            powder, turmeric powder, and curry powder.
                        </li>
                        <li>Cover the pan and let the mixture cook.</li>
                        <li>Let the spices cook for about 10 minutes.</li>
                        <li>
                            Wash the soaked black eyed beans thoroughly with water and
                            add them to the pan.
                        </li>
                        <li>
                            Cook the black eyed beans for about 30 minutes until they
                            become soft. Stir regularly to mix them with the onion and
                            tomato gravy.
                        </li>
                        <li>Add salt to taste.</li>
                        <li>
                            Add Kitchen King spice, garam masala powder, and amchoor powder.
                        </li>
                        <li>
                            Your curry is ready. Enjoy it with white rice.
                        </li>
                    </ol>
                </div>

                <h2>Final Product</h2>

                <Image
                    src="/blackeyedbeans.jpg"
                    alt="Black Eyed Peas Curry (Lobia Masala) served in a bowl"
                    fluid
                    rounded
                    thumbnail
                    loading="lazy"
                    className="recipe-image"
                />

                {/* Preparation Video */}
                <section className="preparation-video">
                    <h2>Black Eyed Peas Curry Preparation Video</h2>

                    <div className="ratio ratio-1x1 video-container">
                        <iframe
                            src="https://www.youtube.com/embed/yiKLvJ7gBMw"
                            title="How to Make Black Eyed Peas Curry - Traditional Indian Recipe"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>
                </section>

                {/* Related Recipes */}
                <section className="related-recipes">
                    <h2>Related Vegetarian Recipes</h2>

                    <p className="related-recipes-intro">
                        If you enjoyed this Black Eyed Peas Curry (Lobia Masala),
                        you may also like these delicious vegetarian recipes:
                    </p>

                    <Row className="g-4">

                        {/* Rajmah */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/rajmah.jpg"
                                    alt="Rajmah Kidney Bean Curry"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Rajmah (Kidney Bean Curry)
                                    </h3>
                                    <p className="recipe-card-description">
                                        A hearty North Indian curry made with tender kidney
                                        beans simmered in a flavorful tomato and spice gravy.
                                    </p>
                                </div>

                                <Link to="/rajmah" className="view-recipe-btn">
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
                                    alt="Dal Makhani Punjabi Lentils"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Dal Makhani – Slow-Cooked Punjabi Lentils
                                    </h3>
                                    <p className="recipe-card-description">
                                        A rich and creamy Punjabi lentil dish made with
                                        black lentils and aromatic spices.
                                    </p>
                                </div>

                                <Link to="/dalmakhani" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                        {/* Quinoa Moong Dal Khichdi */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/quinoamoongdal.jpg"
                                    alt="Quinoa Moong Dal Khichdi"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Quinoa Moong Dal Khichdi
                                    </h3>
                                    <p className="recipe-card-description">
                                        A wholesome one-pot meal combining moong dal,
                                        quinoa, and aromatic spices.
                                    </p>
                                </div>

                                <Link to="/quinoamoongdal" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                        {/* Mexican Rice with Black Beans */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/ricebeans.jpg"
                                    alt="Mexican Rice with Black Beans"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Mexican Rice with Black Beans
                                    </h3>
                                    <p className="recipe-card-description">
                                        A flavorful combination of Mexican-style rice
                                        and hearty black beans.
                                    </p>
                                </div>

                                <Link to="/riceandbeans" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                        {/* Besan Curry */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/besan.jpg"
                                    alt="Besan Curry Chickpea Flour Curry"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Besan Curry (Chickpea Flour Curry)
                                    </h3>
                                    <p className="recipe-card-description">
                                        A simple and flavorful Indian curry made with
                                        besan and aromatic spices.
                                    </p>
                                </div>

                                <Link to="/besan" className="view-recipe-btn">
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

export default Blackeyedbeans;