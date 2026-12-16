import React, { Component } from "react";
import Image from "react-bootstrap/Image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { faCarrot, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

class Cabbage extends Component {
    render() {

        return (
            <div className="recipe-page">
                <Helmet>
                    <meta charSet="utf-8" />

                    <title>
                        Cabbage Curry Recipe | Indian-Style Cabbage Curry |
                        Fearless Vegetarian
                    </title>

                    <link
                        rel="canonical"
                        href="https://fearlessvegetarian.netlify.app/cabbage"
                    />

                    <meta
                        name="description"
                        content="Make flavorful Indian-style Cabbage Curry with shredded cabbage, green peas, onions, tomatoes, and aromatic Indian spices. An easy and delicious vegetarian recipe."
                    />

                    <meta
                        name="keywords"
                        content="cabbage curry, Indian cabbage curry, cabbage recipe, cabbage and peas curry, vegetarian cabbage recipe, vegan curry, Indian vegetarian recipes, patta gobi, cabbage sabzi, Fearless Vegetarian"
                    />

                    <meta
                        property="og:title"
                        content="Cabbage Curry Recipe | Indian-Style Cabbage Curry"
                    />

                    <meta
                        property="og:type"
                        content="article"
                    />

                    <meta
                        property="og:url"
                        content="https://fearlessvegetarian.netlify.app/cabbage"
                    />

                    <meta
                        property="og:image"
                        content="https://fearlessvegetarian.netlify.app/cabbage.jpg"
                    />

                    <meta
                        property="og:description"
                        content="Make flavorful Indian-style Cabbage Curry with shredded cabbage, green peas, onions, tomatoes, and aromatic Indian spices."
                    />

                    <meta
                        property="og:site_name"
                        content="Fearless Vegetarian"
                    />
                </Helmet>

                <article>
                    <h1>
                        Cabbage Curry Recipe – Indian-Style Patta Gobi
                    </h1>

                    <p className="lead recipe-description">
                        Make delicious Indian-style Cabbage Curry with
                        tender shredded cabbage, green peas, onions,
                        tomatoes, and aromatic spices. This simple
                        vegetarian curry is flavorful, comforting, and
                        easy to prepare at home.
                    </p>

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
                            <strong className="recipe-time-value">45 min</strong>
                            <span className="recipe-time-label">Total Cooking Time</span>
                        </div>
                    </div>

                    <section className="ingredients">
                        <h2>
                            <FontAwesomeIcon
                                icon={faCarrot}
                                className="ingredient-heading-icon"
                            />{" "}
                            Ingredients
                        </h2>

                        <ul className="ingredient-list">
                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>1 tablespoon olive oil</span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>
                                    1 teaspoon salt, adjusted to taste
                                </span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>
                                    1 tablespoon coriander powder
                                </span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>
                                    1 teaspoon turmeric powder
                                </span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>
                                    1/2 teaspoon red chili powder,
                                    adjusted to taste
                                </span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>1 teaspoon cumin seeds</span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>1 teaspoon mustard seeds</span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>1 teaspoon garam masala</span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>1 cup green peas</span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>
                                    1 medium or large onion,
                                    finely chopped
                                </span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>
                                    1 medium tomato, finely chopped
                                </span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>3 cloves garlic, minced</span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>1 inch ginger, minced</span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>4 cups cabbage, shredded</span>
                            </li>

                            <li>
                                <FontAwesomeIcon
                                    icon={faCarrot}
                                    className="ingredient-icon"
                                />
                                <span>
                                    1 teaspoon kasuri methi
                                    (dried fenugreek leaves)
                                </span>
                            </li>
                        </ul>
                    </section>

                    <section className="instructions">
                        <h2>
                            Instructions
                        </h2>

                        <ol className="instruction-list">
                            <li>
                                In a large non-stick pan, heat 3 teaspoons
                                of oil. Add the cumin seeds and mustard
                                seeds and sauté until aromatic.
                            </li>

                            <li>
                                Add the onion, minced ginger, and minced
                                garlic. Sauté until the onion becomes
                                translucent.
                            </li>

                            <li>
                                Add the tomato and sauté until soft and
                                mushy.
                            </li>

                            <li>
                                Add turmeric powder, red chili powder,
                                coriander powder, and salt. Mix well and
                                sauté the spices with the vegetables.
                            </li>

                            <li>
                                Add the shredded cabbage and green peas.
                            </li>

                            <li>
                                Stir gently to combine all the ingredients.
                                Cook until the cabbage is tender and the
                                peas are cooked through.
                            </li>

                            <li>
                                Add the garam masala and mix well.
                            </li>

                            <li>
                                Cook for another 5 minutes, allowing the
                                flavors to combine.
                            </li>

                            <li>
                                Sprinkle kasuri methi over the curry and
                                mix gently.
                            </li>

                            <li>
                                Serve the cabbage curry hot with Indian
                                bread.
                            </li>
                        </ol>
                    </section>

                    <section className="final-product">
                        <h2>Final Product</h2>
                        <div className="recipe-image-wrapper">
                            <Image
                                src="/cabbage.jpg"
                                alt="Indian-style cabbage curry with green peas and aromatic spices"
                                rounded
                                fluid
                                loading="lazy"
                                className="recipe-image"
                            />
                        </div>
                    </section>

                    {/* Preparation Video */}
                    <section className="preparation-video">
                        <h2>Black Eyed Peas Curry Preparation Video</h2>

                        <div className="ratio ratio-1x1 video-container">
                            <iframe
                                src="https://www.youtube.com/embed/4Kw-8PPg8Zs"
                                title="How to Make Black Eyed Peas Curry - Traditional Indian Recipe"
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
                            If you enjoyed this Cabbage Curry, you may also like these
                            flavorful and comforting vegetarian recipes. Perfect for
                            everyday meals and family dinners.
                        </p>

                        <Row className="g-4">

                            {/* Aloo Gobi */}
                            <Col xs={12} sm={6} md={4}>
                                <article className="recipe-card h-100">
                                    <Image
                                        src="/aloogobi.jpg"
                                        alt="Aloo Gobi Potato Cauliflower Curry"
                                        fluid
                                        rounded
                                    />

                                    <div className="recipe-card-content">
                                        <h3 className="recipe-card-title">
                                            Aloo Gobi (Potato Cauliflower Curry)
                                        </h3>
                                        <p className="recipe-card-description">
                                            A classic Indian vegetarian curry made with tender
                                            potatoes, cauliflower, and aromatic spices.
                                        </p>
                                    </div>

                                    <Link to="/aloogobi" className="view-recipe-btn">
                                        <span>View Recipe</span>
                                        <FontAwesomeIcon icon={faArrowRight} />
                                    </Link>
                                </article>
                            </Col>

                            {/* Saag Paneer */}
                            <Col xs={12} sm={6} md={4}>
                                <article className="recipe-card h-100">
                                    <Image
                                        src="/saagpaneer.jpg"
                                        alt="Saag Paneer Spinach and Paneer Curry"
                                        fluid
                                        rounded
                                    />

                                    <div className="recipe-card-content">
                                        <h3 className="recipe-card-title">
                                            Saag Paneer – Spinach and Paneer Curry
                                        </h3>
                                        <p className="recipe-card-description">
                                            Creamy spinach cooked with soft paneer and aromatic
                                            Indian spices for a wholesome vegetarian curry.
                                        </p>
                                    </div>

                                    <Link to="/saagpaneer" className="view-recipe-btn">
                                        <span>View Recipe</span>
                                        <FontAwesomeIcon icon={faArrowRight} />
                                    </Link>
                                </article>
                            </Col>

                            {/* Creamy Potato Curry */}
                            <Col xs={12} sm={6} md={4}>
                                <article className="recipe-card h-100">
                                    <Image
                                        src="/potatocapsicum.jpg"
                                        alt="Creamy Potato Curry in Roasted Red Pepper Gravy"
                                        fluid
                                        rounded
                                    />

                                    <div className="recipe-card-content">
                                        <h3 className="recipe-card-title">
                                            Creamy Potato Curry in Roasted Red Pepper Gravy
                                        </h3>
                                        <p className="recipe-card-description">
                                            Tender potatoes simmered in a rich and creamy roasted
                                            red pepper gravy with flavorful spices.
                                        </p>
                                    </div>

                                    <Link to="/potatocapsicum" className="view-recipe-btn">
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
                                        alt="Dal Makhani Creamy Punjabi Lentils"
                                        fluid
                                        rounded
                                    />

                                    <div className="recipe-card-content">
                                        <h3 className="recipe-card-title">
                                            Dal Makhani – Creamy Punjabi Lentils
                                        </h3>
                                        <p className="recipe-card-description">
                                            Rich and creamy Punjabi-style lentils slow-cooked
                                            with aromatic spices for a comforting vegetarian meal.
                                        </p>
                                    </div>

                                    <Link to="/dalmakhani" className="view-recipe-btn">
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
                                        alt="Chickpea Flour Curry Besan Curry"
                                        fluid
                                        rounded
                                    />

                                    <div className="recipe-card-content">
                                        <h3 className="recipe-card-title">
                                            Chickpea Flour Curry (Besan Curry)
                                        </h3>
                                        <p className="recipe-card-description">
                                            A flavorful Indian curry made with chickpea flour,
                                            yogurt, and aromatic spices for a comforting meal.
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
                </article>
            </div>
        );
    }
}

export default Cabbage;