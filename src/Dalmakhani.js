
import React, { Component } from "react";
import Image from "react-bootstrap/Image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { faCarrot, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import RecipeSchema from "./RecipeSchema";

class DalMakhani extends Component {
    render() {
        return (
            <div className="recipe-page">

                <RecipeSchema
                    name="Dal Makhani Recipe (Punjabi Black Lentil Curry)"
                    description="Authentic Dal Makhani made with whole black lentils (urad dal), kidney beans, butter, and aromatic Indian spices. This rich and creamy Punjabi curry is slow-cooked for deep flavor and pairs perfectly with naan or rice."
                    image="https://fearlessvegetarian.netlify.app/dalmakhani.jpg"
                    url="https://fearlessvegetarian.netlify.app/dalmakhani/"
                    prepTime="PT8H"
                    cookTime="PT2H45M"
                    totalTime="PT10H45M"
                    recipeYield="2 servings"
                    ingredients={[
                        "1 cup whole black gram (urad dal)",
                        "1/4 cup red kidney beans (rajma)",
                        "2 tablespoons Dal Makhani masala",
                        "1 tablespoon coriander powder",
                        "1 tablespoon garam masala",
                        "1 tablespoon Kitchen King masala",
                        "1 tablespoon cumin seeds",
                        "1/8 teaspoon red chili powder",
                        "1 onion",
                        "2 tomatoes",
                        "2 pieces ginger",
                        "Garlic, as needed",
                        "2 bay leaves",
                        "2 green cardamoms",
                        "1 black cardamom",
                        "5 cloves",
                        "Olive oil, as needed",
                        "Salt to taste",
                        "Butter, as needed",
                        "1/2 teaspoon kasuri methi (dried fenugreek leaves)"
                    ]}
                    instructions={[
                        "Rinse the urad dal and kidney beans thoroughly. Soak them in fresh water for 6 to 8 hours or overnight.",
                        "Drain the soaked lentils and beans. Add fresh water and pressure cook for approximately 35 to 40 minutes, until soft.",
                        "Allow the pressure to release naturally. Check that the urad dal and kidney beans are completely tender.",
                        "Heat olive oil in a non-stick pan.",
                        "Blend the ginger, garlic, tomatoes, onion, and cloves into a smooth puree.",
                        "Add the puree to the heated pan.",
                        "Add the bay leaf, crushed black cardamom, green cardamoms, and cumin seeds.",
                        "Add finely chopped onion and saute until golden or light brown.",
                        "Cook the tomato mixture until the raw smell disappears.",
                        "Add Dal Makhani masala, chili powder, garam masala, coriander powder, and Kitchen King masala.",
                        "Mix the spices thoroughly and cook for approximately 10 minutes.",
                        "Lightly mash some of the cooked lentils and kidney beans.",
                        "Add the cooked lentils and beans to the masala.",
                        "Add approximately one cup of water and mix well.",
                        "Simmer on low heat for 60 minutes, stirring occasionally.",
                        "Crush the kasuri methi between your palms and add it to the dal. Adjust salt to taste.",
                        "Add butter and additional water as needed. Cook for another 60 minutes on low heat.",
                        "Serve hot with garlic naan, roti, or rice."
                    ]}
                />

                <Helmet>
                    <meta charSet="utf-8" />

                    <title>
                        Dal Makhani Recipe (Punjabi Black Lentil Curry) | Fearless Vegetarian
                    </title>

                    <link
                        rel="canonical"
                        href="https://fearlessvegetarian.netlify.app/dalmakhani/"
                    />

                    <meta
                        name="description"
                        content="Authentic Dal Makhani recipe made with whole black lentils (urad dal), kidney beans, butter, and aromatic Indian spices. This rich Punjabi curry is slow-cooked for deep flavor and pairs perfectly with naan or rice."
                    />

                    <meta
                        name="keywords"
                        content="dal makhani recipe, Punjabi dal makhani, black lentil curry, urad dal recipe, kidney bean curry, restaurant style dal makhani, Indian lentil curry, vegetarian Indian recipes, North Indian food, dal makhani with rice, dal makhani with naan, Fearless Vegetarian"
                    />

                    {/* Open Graph */}
                    <meta
                        property="og:title"
                        content="Dal Makhani Recipe (Punjabi Black Lentil Curry)"
                    />

                    <meta
                        property="og:description"
                        content="Learn how to make authentic Dal Makhani with whole black lentils, kidney beans, butter, and Indian spices. A rich and creamy Punjabi favorite."
                    />

                    <meta
                        property="og:url"
                        content="https://fearlessvegetarian.netlify.app/dalmakhani/"
                    />

                    <meta
                        property="og:image"
                        content="https://fearlessvegetarian.netlify.app/dalmakhani.jpg"
                    />

                    <meta property="og:type" content="article" />
                    <meta property="og:site_name" content="Fearless Vegetarian" />

                    {/* Twitter */}
                    <meta name="twitter:card" content="summary_large_image" />

                    <meta
                        name="twitter:title"
                        content="Dal Makhani Recipe (Punjabi Black Lentil Curry)"
                    />

                    <meta
                        name="twitter:description"
                        content="Rich, creamy, and slow-cooked Dal Makhani made with black lentils and kidney beans. A classic Punjabi comfort food recipe."
                    />

                    <meta
                        name="twitter:image"
                        content="https://fearlessvegetarian.netlify.app/dalmakhani.jpg"
                    />
                </Helmet>

                <h1>
                    Dal Makhani Recipe (Punjabi Black Lentil Curry) – Rich, Creamy &amp; Slow-Cooked
                </h1>

                <p className="recipe-intro">
                    Enjoy this rich and creamy Punjabi Dal Makhani made with whole black
                    lentils (urad dal), kidney beans, butter, and aromatic Indian spices.
                    Slow-cooked for deep flavor, this comforting North Indian curry pairs
                    perfectly with garlic naan, roti, or steamed basmati rice.
                </p>

                <div className="recipe-time-info">

                    <div className="recipe-time-item">
                        <span className="material-symbols-outlined">restaurant</span>
                        <strong className="recipe-time-value">2</strong>
                        <span className="recipe-time-label">Servings</span>
                    </div>

                    <div className="recipe-time-item">
                        <FontAwesomeIcon icon={faClock} />
                        <strong className="recipe-time-value">8 hrs</strong>
                        <span className="recipe-time-label">Prep Time</span>
                    </div>

                    <div className="recipe-time-item">
                        <FontAwesomeIcon icon={faClock} />
                        <strong className="recipe-time-value">2 hrs 45 min</strong>
                        <span className="recipe-time-label">Cook Time</span>
                    </div>

                    <div className="recipe-time-item">
                        <FontAwesomeIcon icon={faClock} />
                        <strong className="recipe-time-value">10 hrs 45 min</strong>
                        <span className="recipe-time-label">Total Time</span>
                    </div>

                </div>

                <p className="recipe-note">
                    <strong>Cooking Tip:</strong> Soak the urad dal and kidney beans
                    overnight for best results. Slow cooking allows the lentils to absorb
                    the spices and develop the rich, creamy flavor of traditional
                    Punjabi Dal Makhani.
                </p>


                {/* Ingredients */}
                <div className="ingredients">
                    <h3>Ingredients</h3>

                    <ul className="ingredient-list">
                        {[
                            "1 cup whole black gram (urad dal)",
                            "1/4 cup red kidney beans (rajma)",
                            "2 tablespoons Dal Makhani masala",
                            "1 tablespoon coriander powder",
                            "1 tablespoon garam masala",
                            "1 tablespoon Kitchen King masala",
                            "1/8 teaspoon red chili powder",
                            "1 tablespoon cumin seeds",
                            "1 onion",
                            "2 whole tomatoes",
                            "2 small pieces of peeled ginger",
                            "Garlic, as needed",
                            "2 bay leaves",
                            "2 green cardamoms",
                            "1 black cardamom",
                            "5 cloves",
                            "Olive oil, as needed",
                            "Salt to taste",
                            "Butter, as needed",
                            "1/2 teaspoon kasuri methi (dried fenugreek leaves)"
                        ].map((ingredient, index) => (
                            <li key={index}>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                {" "}{ingredient}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Instructions */}
                <div className="ingredients">
                    <h3>Instructions</h3>

                    <ol>
                        <li>
                            Add 1 cup urad dal (black lentils) and 1/4 cup rajma
                            (red kidney beans) to a large pot. Rinse thoroughly
                            several times. Drain and add 3 to 4 cups of fresh
                            water. Soak for 6 to 8 hours or overnight.
                        </li>

                        <li>
                            Drain the soaked lentils and beans. Add approximately
                            4 cups of fresh water and pressure cook for 35 to 40
                            minutes, or until soft.
                        </li>

                        <li>
                            Allow the pressure to release naturally. Check that
                            both the kidney beans and urad dal are completely
                            tender and can be mashed easily between your fingers.
                        </li>

                        <li>
                            Heat 1 tablespoon of olive oil in a non-stick pan.
                        </li>

                        <li>
                            Add ginger, garlic, tomatoes, onion, and cloves to
                            a blender or food processor. Blend into a smooth puree.
                        </li>

                        <li>
                            Add the puree to the heated pan.
                        </li>

                        <li>
                            Add 1 bay leaf, crushed black cardamom, 2 crushed
                            green cardamoms, and cumin seeds.
                        </li>

                        <li>
                            Add finely chopped onion and saute until golden
                            or light brown.
                        </li>

                        <li>
                            Cook the tomato mixture until the raw smell disappears.
                        </li>

                        <li>
                            Add chili powder, garam masala, coriander powder,
                            and Kitchen King masala.
                        </li>

                        <li>
                            Mix all the ingredients thoroughly. Cover and cook
                            for approximately 10 minutes.
                        </li>

                        <li>
                            Lightly mash some of the cooked lentils and beans.
                        </li>

                        <li>
                            Add the cooked lentils and kidney beans to the masala.
                        </li>

                        <li>
                            Add approximately 1 cup of water and mix well.
                        </li>

                        <li>
                            Simmer the lentils on low heat for 60 minutes,
                            stirring occasionally.
                        </li>

                        <li>
                            Taste the dal and add more salt if needed. Crush
                            1/2 teaspoon kasuri methi between your palms and
                            add it to the curry.
                        </li>

                        <li>
                            Add another cup of water and some butter. Cook
                            for another 60 minutes on low heat.
                        </li>

                        <li>
                            Your Dal Makhani is ready! Enjoy it hot with
                            garlic naan, roti, or rice.
                        </li>
                    </ol>
                </div>

                {/* Final Product */}
                <h2>Final Product</h2>

                <Image
                    src="/dalmakhani.jpg"
                    alt="Traditional Indian Dal Makhani made with black lentils, kidney beans, butter, and aromatic spices"
                    fluid
                    thumbnail
                    rounded
                    loading="lazy"
                    className="recipe-image mx-auto d-block"
                />

                {/* Preparation Video */}
                <section>
                    <h2>Dal Makhani Preparation Video</h2>

                    <div className="ratio ratio-1x1 video-container">
                        <iframe
                            src="https://www.youtube.com/embed/g4WcrkJKDKo"
                            title="Dal Makhani Preparation Video"
                            allowFullScreen
                        ></iframe>
                    </div>
                </section>

                {/* Related Vegetarian Recipes */}
                <section className="you-may-also-like">
                    <h2>Related Vegetarian Recipes</h2>

                    <p className="related-recipes-intro">
                        If you enjoyed this creamy Dal Makhani recipe, you may
                        also like these flavorful and comforting vegetarian
                        recipes. Perfect for everyday meals and family dinners.
                    </p>

                    <Row className="g-4">

                        {/* Shahi Paneer */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/paneer.jpg"
                                    alt="Shahi Paneer"
                                    fluid
                                    rounded
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Shahi Paneer
                                    </h3>
                                    <p className="recipe-card-description">
                                        Soft paneer cooked in a rich, creamy,
                                        and mildly spiced Indian gravy for a
                                        delicious vegetarian curry.
                                    </p>
                                </div>

                                <Link to="/paneer" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                        {/* Okra Delight */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/okra.jpg"
                                    alt="Okra Delight"
                                    fluid
                                    rounded
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Okra Delight
                                    </h3>
                                    <p className="recipe-card-description">
                                        Tender okra cooked with aromatic spices
                                        for a flavorful and easy vegetarian
                                        side dish.
                                    </p>
                                </div>

                                <Link to="/okra" className="view-recipe-btn">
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
                                    alt="Masoor Dal Red Lentil Curry"
                                    fluid
                                    rounded
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Masoor Dal (Red Lentil Curry)
                                    </h3>
                                    <p className="recipe-card-description">
                                        A comforting red lentil curry cooked
                                        with tomatoes, aromatic spices, and
                                        fresh herbs.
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
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Black Eyed Peas Curry
                                    </h3>
                                    <p className="recipe-card-description">
                                        Hearty black eyed peas simmered in a
                                        flavorful Indian gravy with aromatic
                                        spices and herbs.
                                    </p>
                                </div>

                                <Link
                                    to="/blackeyedbeans"
                                    className="view-recipe-btn"
                                >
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
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        South Indian Upma
                                    </h3>
                                    <p className="recipe-card-description">
                                        A comforting South Indian breakfast
                                        made with semolina, vegetables,
                                        aromatic spices, and fresh herbs.
                                    </p>
                                </div>

                                <Link to="/upma" className="view-recipe-btn">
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
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Quinoa Moong Dal Khichdi
                                    </h3>
                                    <p className="recipe-card-description">
                                        A wholesome one-pot meal made with
                                        quinoa, moong dal, vegetables, and
                                        aromatic Indian spices.
                                    </p>
                                </div>

                                <Link
                                    to="/quinoamoongdal"
                                    className="view-recipe-btn"
                                >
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

export default DalMakhani;
