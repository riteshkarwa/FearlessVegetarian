
import React, { Component } from "react";
import Image from "react-bootstrap/Image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { faCarrot, faArrowRight } from "@fortawesome/free-solid-svg-icons";

class Shahipaneer extends Component {
    render() {
        return (
            <div className="recipe-page">

                <Helmet>
                    <meta charSet="utf-8" />
                    <title>Shahi Paneer Recipe | Creamy Indian Paneer Curry</title>

                    <link
                        rel="canonical"
                        href="https://fearlessvegetarian.netlify.app/paneer/"
                    />

                    <meta
                        name="description"
                        content="Make delicious Shahi Paneer with soft Indian cottage cheese in a rich, creamy cashew and tomato gravy flavored with aromatic Indian spices."
                    />

                    <meta
                        name="keywords"
                        content="Shahi Paneer recipe, creamy Shahi Paneer, Indian paneer curry, restaurant style Shahi Paneer, paneer gravy, cashew gravy, vegetarian Indian recipes"
                    />

                    <meta
                        property="og:title"
                        content="Shahi Paneer Recipe | Creamy Indian Paneer Curry"
                    />

                    <meta
                        property="og:description"
                        content="Enjoy rich and creamy Shahi Paneer made with paneer, cashews, tomatoes, yogurt, and aromatic Indian spices."
                    />

                    <meta
                        property="og:image"
                        content="https://fearlessvegetarian.netlify.app/paneer.jpg"
                    />

                    <meta
                        property="og:url"
                        content="https://fearlessvegetarian.netlify.app/paneer/"
                    />
                </Helmet>

                {/* Recipe Heading */}
                <h1>
                    Shahi Paneer Recipe – Creamy Indian Cottage Cheese Curry
                </h1>

                <p className="recipe-intro">
                    Shahi Paneer is a rich and delicious North Indian dish
                    featuring soft, pillowy paneer cubes in a creamy gravy
                    made with cashews, tomatoes, yogurt, and aromatic spices.
                    This restaurant-style vegetarian curry pairs beautifully
                    with naan, roti, or basmati rice.
                </p>

                {/* Recipe Information */}
                <div className="recipe-time-info">

                    <div className="recipe-time-item">
                        <span className="material-symbols-outlined">
                            restaurant
                        </span>
                        <strong className="recipe-time-value">2</strong>
                        <span className="recipe-time-label">Servings</span>
                    </div>

                    <div className="recipe-time-item">
                        <FontAwesomeIcon icon={faClock} />
                        <strong className="recipe-time-value">60 min</strong>
                        <span className="recipe-time-label">Cook Time</span>
                    </div>

                </div>

                {/* Ingredients */}
                <div className="ingredients">
                    <h2>Ingredients</h2>

                    <ul className="ingredient-list">
                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            250g paneer (Indian cottage cheese), cubed
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            2 onions, finely chopped
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            2 tomatoes, finely chopped
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            1/2 cup cashew nuts, soaked in water for 30 minutes
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            2 cloves garlic, minced
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            1-inch ginger, grated
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            2 green chilies, finely chopped
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            1 teaspoon cumin seeds
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            1 teaspoon coriander powder
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            1/2 teaspoon turmeric powder
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            1/2 teaspoon red chili powder (adjust to taste)
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            1 teaspoon garam masala
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            1/4 cup plain yogurt
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            Salt to taste
                        </li>

                        <li>
                            <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
                            Fresh coriander leaves for garnish (optional)
                        </li>
                    </ul>
                </div>

                {/* Instructions */}
                <div className="ingredients">
                    <h2>Instructions</h2>

                    <ol>
                        <li>
                            If you're using store-bought paneer, soak it in
                            warm water for 15 to 20 minutes and pat dry.
                        </li>

                        <li>
                            Heat oil or ghee in a pan over medium heat.
                        </li>

                        <li>
                            Add 12 whole or split cashews and 2 to 3 green
                            cardamoms. Shallow fry them for 1 to 2 minutes.
                        </li>

                        <li>
                            Add 1 cup of cubed onions and 1 slit green chili.
                            Sauté until the onions turn transparent. If you
                            prefer a hot and spicy Shahi Paneer, use green
                            chili at this stage. For a tomato-based dish,
                            add the optional cubed tomatoes (1 or 2).
                        </li>

                        <li>
                            Cook the onion and nut mixture until the onion
                            turns soft.
                        </li>

                        <li>
                            Transfer all the ingredients to a blender and
                            add one whole tomato. Blend until smooth.
                        </li>

                        <li>
                            In the same pan, heat 1 tablespoon of oil or ghee.
                            Add 1/2 teaspoon of cumin (jeera) or shahi jeera,
                            along with 2 to 3 cloves and 1 to 2 inches of
                            cinnamon. Sauté on low heat for about a minute
                            until fragrant.
                        </li>

                        <li>
                            Add 1 teaspoon of chopped ginger and garlic.
                            Sauté for 1 to 2 minutes until the raw smell
                            disappears.
                        </li>

                        <li>
                            Add the onion, tomato, and cashew paste, along
                            with 1/4 teaspoon of red chili powder,
                            3/4 to 1 teaspoon of garam masala,
                            1/2 teaspoon of turmeric, and 1/2 teaspoon
                            of salt. Adjust to taste.
                        </li>

                        <li>
                            Mix thoroughly and cook for 3 to 4 minutes until
                            the raw aroma of the spices fades and the mixture
                            thickens. Beat 1/2 cup of thick curd or plain
                            yogurt until smooth. Reduce the heat to low and
                            gradually incorporate the beaten curd.
                        </li>

                        <li>
                            Allow the paneer gravy to simmer until it thickens.
                        </li>

                        <li>
                            Add 3/4 cup of water and a pinch of saffron strands.
                            Mix well.
                        </li>

                        <li>
                            Cook until the gravy thickens or releases oil
                            on the surface. Taste and adjust the seasoning
                            if needed.
                        </li>

                        <li>
                            Garnish with fresh coriander leaves and serve
                            hot with rice or naan bread.
                        </li>
                    </ol>
                </div>

                {/* Final Product */}
                <h2>Final Product</h2>
                <Image
                    src="/paneer.jpg"
                    alt="Creamy Shahi Paneer made with Indian cottage cheese in rich gravy served in a bowl"    
                    fluid
                    thumbnail
                    rounded
                    loading="lazy"
                    className="recipe-image mx-auto d-block"
                />

                {/* YouTube Preparation Video */}
                <div>
                    <h2>Shahi Paneer Preparation Video</h2>

                    <div className="ratio ratio-1x1 video-container">
                        <iframe
                            src="https://www.youtube.com/embed/QVkVreW4dPw"
                            title="How to Make Shahi Paneer - Creamy Indian Cottage Cheese Curry"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>

                {/* You May Also Like */}
                <section className="you-may-also-like">

                    <h2>You May Also Like</h2>

                    <p className="related-recipes-intro">
                        If you enjoyed this creamy Shahi Paneer, explore
                        these delicious vegetarian recipes for more
                        comforting Indian meals.
                    </p>

                    <Row className="g-4">

                        {/* Potato Capsicum */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">

                                <Image
                                    src="/potatocapsicum.jpg"
                                    alt="Potato curry in roasted red pepper cashew gravy"
                                    fluid
                                    rounded
                                    thumbnail
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Creamy Potato Capsicum Curry
                                    </h3>

                                    <p className="recipe-card-description">
                                        A flavorful potato curry prepared
                                        with roasted red pepper and creamy
                                        cashew gravy.
                                    </p>
                                </div>

                                <Link
                                    to="/potatocapsicum"
                                    className="view-recipe-btn"
                                >
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>

                            </article>
                        </Col>

                        {/* Cabbage Curry */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">

                                <Image
                                    src="/cabbage.jpg"
                                    alt="Indian cabbage curry Patta Gobi"
                                    fluid
                                    rounded
                                    thumbnail
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Cabbage Curry (Patta Gobi)
                                    </h3>

                                    <p className="recipe-card-description">
                                        A simple and delicious Indian
                                        cabbage curry seasoned with
                                        aromatic spices.
                                    </p>
                                </div>

                                <Link
                                    to="/cabbage"
                                    className="view-recipe-btn"
                                >
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>

                            </article>
                        </Col>

                        {/* Black Eyed Peas */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">

                                <Image
                                    src="/blackeyedbeans.jpg"
                                    alt="Indian black eyed peas curry"
                                    fluid
                                    rounded
                                    thumbnail
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Black Eyed Peas Curry
                                    </h3>

                                    <p className="recipe-card-description">
                                        A hearty Indian curry made with
                                        nutritious black eyed peas and
                                        flavorful spices.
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

                        {/* Quinoa Moong Dal Khichdi */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">

                                <Image
                                    src="/quinoamoongdal.jpg"
                                    alt="Quinoa moong dal khichdi"
                                    fluid
                                    rounded
                                    thumbnail
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Quinoa Moong Dal Khichdi
                                    </h3>

                                    <p className="recipe-card-description">
                                        A wholesome and comforting one-pot
                                        meal made with quinoa and yellow
                                        moong dal.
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

                        {/* Indian Spiced Potatoes */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">

                                <Image
                                    src="/anytimepotato.jpg"
                                    alt="Indian spiced potatoes"
                                    fluid
                                    rounded
                                    thumbnail
                                    loading="lazy"
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Indian Spiced Potatoes
                                    </h3>

                                    <p className="recipe-card-description">
                                        Delicious potatoes seasoned with
                                        traditional Indian spices for an
                                        easy vegetarian dish.
                                    </p>
                                </div>

                                <Link
                                    to="/potato"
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

export default Shahipaneer;
