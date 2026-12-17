import React, { Component } from "react";
import Image from 'react-bootstrap/Image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-regular-svg-icons';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { faCarrot, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import RecipeSchema from "./RecipeSchema";

class Rajmah extends Component {
    render() {
        return (
            <div className="recipe-page">
                <RecipeSchema
                    name="Rajma Masala (Indian Kidney Bean Curry)"
                    description="Authentic Punjabi Rajma Masala made with red kidney beans, onions, tomatoes, garlic, ginger, and aromatic Indian spices. A healthy vegetarian curry served with rice or naan."
                    image="https://fearlessvegetarian.netlify.app/rajmah.jpg"
                    url="https://fearlessvegetarian.netlify.app/rajmah"

                    prepTime="PT15M"
                    cookTime="PT45M"
                    totalTime="PT60M"

                    recipeYield="2 Servings"

                    recipeCategory="Main Course"
                    recipeCuisine="Indian"

                    keywords="Rajma Masala, Kidney Bean Curry, Punjabi Rajma, Indian Curry, Vegetarian Dinner"

                    video="https://www.youtube.com/watch?v=QROugaifSsE"

                    instructions={[
                        "Soak rajma overnight.",
                        "Pressure cook until soft.",
                        "Prepare onion tomato masala.",
                        "Add spices and cooked rajma.",
                        "Simmer for 15 minutes.",
                        "Serve hot with rice."
                    ]}

                    nutrition={{
                        calories: "330 calories",
                        proteinContent: "15 g",
                        carbohydrateContent: "45 g",
                        fatContent: "9 g"
                    }}

                    ingredients={[
                        "1 cup dried kidney beans",
                        "2 tablespoons oil",
                        "1 onion",
                        "2 tomatoes",
                        "2 teaspoons ginger garlic paste",
                        "2 green chilies",
                        "1 teaspoon cumin seeds",
                        "1 teaspoon coriander powder",
                        "1/2 teaspoon turmeric",
                        "1 teaspoon red chili powder",
                        "1 teaspoon garam masala",
                        "Salt",
                        "Fresh cilantro"
                    ]}
                />
                <Helmet>
                    <meta charSet="utf-8" />

                    <title>
                        Rajma Masala Recipe | Authentic Punjabi Kidney Bean Curry | Fearless Vegetarian
                    </title>

                    <link
                        rel="canonical"
                        href="https://fearlessvegetarian.netlify.app/rajmah"
                    />

                    <meta
                        name="description"
                        content="Learn how to make authentic Punjabi Rajma Masala with kidney beans, onions, tomatoes, ginger, garlic, and Indian spices. An easy vegetarian comfort food recipe served with rice or naan."
                    />

                    <meta
                        name="keywords"
                        content="rajma recipe, rajma masala, kidney bean curry, Punjabi rajma, Indian curry recipe, vegetarian Indian recipes, healthy kidney beans, Fearless Vegetarian"
                    />

                    <meta property="og:title"
                        content="Rajma Masala Recipe | Authentic Punjabi Kidney Bean Curry"
                    />

                    <meta property="og:type" content="article" />

                    <meta property="og:url"
                        content="https://fearlessvegetarian.netlify.app/rajmah"
                    />

                    <meta property="og:image"
                        content="https://fearlessvegetarian.netlify.app/rajmah.jpg"
                    />

                    <meta
                        property="og:description"
                        content="Authentic Punjabi Rajma Masala made with kidney beans simmered in a rich onion tomato gravy and aromatic Indian spices."
                    />

                    <meta name="robots" content="index, follow" />
                </Helmet>
                <h1>Rajma Masala (Punjabi Kidney Bean Curry)</h1>
                <p>
                    Rajma Masala is one of North India's most loved comfort foods.
                    Made with protein-rich kidney beans simmered in a flavorful onion,
                    tomato, ginger, garlic, and spice gravy, this hearty vegetarian curry
                    pairs perfectly with steamed basmati rice, jeera rice, roti, or naan.
                </p>
                <h2>Health Benefits of Rajma</h2>

                <p>
                    Kidney beans are packed with plant-based protein, fiber, iron,
                    magnesium, potassium, and antioxidants. Rajma is a filling,
                    nutritious meal that supports digestion, heart health, and
                    steady energy levels.
                </p>
                <h2>Serving Suggestions</h2>

                <p>
                    Rajma Masala tastes even better when served with:
                </p>

                <ul className="custom-list">
                    <li>
                        <FontAwesomeIcon icon={faArrowRight} className="bullet-icon" />
                        Steamed Basmati Rice
                    </li>

                    <li>
                        <FontAwesomeIcon icon={faArrowRight} className="bullet-icon" />
                        Jeera Rice
                    </li>

                    <li>
                        <FontAwesomeIcon icon={faArrowRight} className="bullet-icon" />
                        Fresh Roti
                    </li>

                    <li>
                        <FontAwesomeIcon icon={faArrowRight} className="bullet-icon" />
                        Butter Naan
                    </li>

                    <li>
                        <FontAwesomeIcon icon={faArrowRight} className="bullet-icon" />
                        Onion Salad
                    </li>

                    <li>
                        <FontAwesomeIcon icon={faArrowRight} className="bullet-icon" />
                        Mango Pickle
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
                        <strong className="recipe-time-value">8 hours</strong>
                        <span className="recipe-time-label">Soaking Time</span>
                    </div>

                    <div className="recipe-time-item">
                        <FontAwesomeIcon icon={faClock} />
                        <strong className="recipe-time-value">1 hour</strong>
                        <span className="recipe-time-label">Cooking Time</span>
                    </div>

                    <div className="recipe-time-item">
                        <FontAwesomeIcon icon={faClock} />
                        <strong className="recipe-time-value">9 hours</strong>
                        <span className="recipe-time-label">Total Time</span>
                    </div>

                </div>
                <div className="ingredients"><h2>Ingredients</h2>
                    <ul className="ingredient-list">
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            1 cup dried Rajma (Red Kidney Beans)</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />Water for soaking and cooking</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />2 tablespoons oil or ghee</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 large onion, finely chopped</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />2 tomatoes, finely chopped</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />2 teaspoons ginger-garlic paste</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1-2 green chilies, finely chopped (adjust to taste)</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 teaspoon cumin seeds</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 teaspoon coriander powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/2 teaspoon turmeric powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 teaspoon red chili powder (adjust to taste)</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 teaspoon garam masala</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />Salt to taste</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />Fresh coriander leaves for garnish (optional)</li>

                    </ul>
                </div>
                <div className="ingredients"><h2>Instructions</h2>
                    <ol>
                        <li>Rinse 1 cup of Rajma thoroughly under cold water. Soak the Rajma in enough water overnight or for at least 8 hours.
                            This helps in reducing the cooking time.</li>
                        <li>Discard the soaking water and rinse the Rajma again. In a stovetop pressure cooker, add the soaked Rajma with fresh water.
                            Pour 1.5 cups of water and pressure cook for 5 whistles.
                            Cook the Rajma with a pinch of salt until they are soft and well-cooked. This usually takes around 15-20 minutes after the first whistle on medium heat.
                            Cooking time may vary based on the type of pressure cooker and the size of Rajma.</li>
                        <li>In a separate pan, heat oil or ghee. Add cumin seeds and let them splutter. Add finely chopped onions and sauté until golden brown.</li>
                        <li>Add ginger-garlic paste and sauté until the raw smell disappears. Add finely chopped tomatoes and cook until they are soft and oil starts separating from the masala.</li>
                        <li>Add turmeric powder, red chili powder, coriander powder, and garam masala. Sauté the spices until the oil separates.</li>
                        <li>Transfer the prepared masala to the cooked Rajma in the pressure cooker. Mix well and simmer for 10-15 minutes, allowing the flavors to meld. Adjust salt and spices according to taste.</li>
                        <li>Garnish with fresh coriander leaves and serve the Rajma with steamed rice or Indian bread (roti/naan).</li>
                    </ol>
                </div>
                <h2>Final Product</h2>
                <Image
                    src="/rajmah.jpg"
                    alt="Authentic Punjabi Rajma Masala made with kidney beans in a rich tomato onion gravy"
                    fluid
                    rounded
                    thumbnail
                    loading="lazy"
                    className="recipe-image"
                />

                {/* Preparation Video */}
                <section className="preparation-video">
                    <h2>Aloo Gobi Preparation Video</h2>

                    <div className="ratio ratio-1x1 video-container">
                        <iframe
                            src="https://www.youtube.com/embed/YugHGr4Cnzk"
                            title="How to Make Aloo Gobi - Traditional Indian Recipe"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>
                </section>
                {/* Related Recipes */}
                <div className="related-recipes" style={{ marginTop: "40px" }}>
                    <h2>More Indian Curry Recipes You'll Love</h2>

                    <p className="related-recipes-intro">
                        If you enjoyed this hearty Rajma (Kidney Bean Curry), you may also like:
                    </p>

                    <Row className="g-4">

                        {/* Dal Makhani */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/dalmakhani.jpg"
                                    alt="Dal Makhani"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">Dal Makhani</h3>

                                    <p className="recipe-card-description">
                                        Creamy slow-cooked black lentils simmered with aromatic
                                        spices for a rich Punjabi favorite.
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
                                        A wholesome one-pot meal combining quinoa, moong dal,
                                        and warming Indian spices.
                                    </p>
                                </div>

                                <Link to="/quinoamoongdal" className="view-recipe-btn">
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

                        {/* Besan Curry */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/besan.jpg"
                                    alt="Besan Curry"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">Besan Curry</h3>

                                    <p className="recipe-card-description">
                                        A comforting yogurt-based curry thickened with
                                        chickpea flour and traditional spices.
                                    </p>
                                </div>

                                <Link to="/besan" className="view-recipe-btn">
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
                                        A satisfying rice dish packed with black beans,
                                        vegetables, and bold flavors.
                                    </p>
                                </div>

                                <Link to="/riceandbeans" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                    </Row>
                </div>

                <p>
                    Rajma Masala is a classic Punjabi comfort food that's easy to prepare and full of flavor.
                    Whether served with steamed rice, jeera rice, roti, or naan, this protein-rich kidney bean
                    curry makes a satisfying vegetarian meal for lunch or dinner.
                </p>
            </div>
        );
    }
}

export default Rajmah;