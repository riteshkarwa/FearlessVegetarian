import React, { Component } from "react";
import Image from 'react-bootstrap/Image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-regular-svg-icons';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { faCarrot, faArrowRight } from "@fortawesome/free-solid-svg-icons";

class Potatosalad extends Component {
    render() {
        return (
            <div className="recipe-page">
                <Helmet>
                    <meta charSet="utf-8" />
                    <title>Chukauni (Nepali Yogurt & Potato Salad) – A Refreshing Himalayan Favorite | Fearless Vegetarian</title>
                    <link rel="canonical" href="https://fearlessvegetarian.netlify.app/potatosalad/" />
                    <meta
                        name="description"
                        content="Discover how to make Chukauni, a classic Nepali yogurt and potato salad. Creamy, tangy, and perfectly spiced, this easy-to-follow recipe is a must-try for authentic Nepali flavors."
                    />
                    <meta
                        name="keywords"
                        content="Chukauni, Nepali potato salad, Nepali yogurt salad, Nepali recipes, traditional Chukauni recipe, potato salad recipe, yogurt potato salad, 
                    easy Nepali recipes, authentic Nepali salad, Chukauni salad, 
                    recipes, cooking, cooking tutorial, Fearless Vegetarian, Vegan"
                    />
                    <meta property="og:title" content="Chukauni—a traditional Nepali yogurt and potato salad" />
                    <meta property="og:type" content="website" />
                    <meta property="og:url" content="https://fearlessvegetarian.netlify.app/potatosalad/" />
                    <meta property="og:image" content="https://fearlessvegetarian.netlify.app/potatosalad.png" />
                    <meta property="og:description" content="Discover how to make Chukauni, a classic Nepali yogurt and potato salad. Creamy, tangy, and perfectly spiced, this easy-to-follow recipe is a must-try for authentic Nepali flavors." />
                </Helmet>
                {/* Recipe Introduction */}
                <section className="recipe-intro">
                    <h1>Chukauni – A Traditional Nepali Yogurt and Potato Salad</h1>

                    <p>
                        Chukauni is a refreshing and flavorful traditional Nepali potato salad
                        made with creamy yogurt, boiled potatoes, and aromatic spices.
                        Popular in the Himalayan region, this delicious dish combines the
                        richness of yogurt with the warmth of roasted cumin, chili, and
                        fresh herbs. It is easy to prepare and makes a wonderful side dish
                        for everyday meals, festive gatherings, or whenever you crave
                        something cool, tangy, and satisfying.
                    </p>

                    <p>
                        Whether you enjoy it alongside rice and curry or serve it as a
                        refreshing salad, this homemade Chukauni recipe brings authentic
                        Nepali flavors to your table with simple, everyday ingredients.
                    </p>
                </section>
                {/* Recipe Information */}
                <div className="recipe-time-info">

                    <div className="recipe-time-item">
                        <span className="material-symbols-outlined">
                            restaurant
                        </span>
                        <strong className="recipe-time-value">1</strong>
                        <span className="recipe-time-label">Serving</span>
                    </div>

                    <div className="recipe-time-item">
                        <FontAwesomeIcon icon={faClock} />
                        <strong className="recipe-time-value">60 min</strong>
                        <span className="recipe-time-label">Cook Time</span>
                    </div>

                </div>
                <div className="ingredients">
                    <h2>Ingredients</h2>
                    <ul className="ingredient-list">
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />3 medium potatoes, boiled and diced</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 cup plain yogurt </li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 small onion, finely chopped</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1–2 green chilies, finely chopped (optional)</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 tsp mustard seeds</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 tsp cumin seeds</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 tsp turmeric powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1–2 tbsp oil</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />Salt as per taste</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 tsp red chili powder</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1–2 tbsp oil</li>
                        <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />Fresh cilantro, chopped (for garnish)</li>
                    </ul>
                </div>
                <div className="ingredients">
                    <h2>Instructions</h2>
                    <ol>
                        <li>Prepare potatoes: Boil potatoes until tender, peel, and dice them. Set aside.</li>
                        <li>
                            Temper spices: Heat oil in a pan. Add mustard seeds and cumin seeds. Once they start to crackle,
                            add turmeric and chili powder. Stir quickly.
                        </li>
                        <li>Mix with vegetables: Add chopped onions and green chilies. Sauté for 2–3 minutes.</li>
                        <li>Combine: In a bowl, mix the boiled potatoes with the yogurt. Add the sautéed spice mixture and salt.
                            Mix gently until everything is well combined.</li>
                        <li>Garnish & Serve: Top with chopped cilantro. Serve chilled or at room temperature as a side dish.</li>
                    </ol>
                </div>
                <h2>Final Product</h2>
                <Image
                    src="/potatosalad.png"
                    alt="Chukauni Recipe – Traditional Nepali Yogurt & Potato Salad"
                    fluid
                    rounded
                    thumbnail
                    loading="lazy"
                    className="recipe-image"
                />

                {/* YouTube Preparation Video */}
                <div>
                    <h2>Chukauni—a traditional Nepali yogurt and potato salad Preparation Video</h2>

                    <div className="ratio ratio-1x1 video-container">
                        <iframe
                            src="https://www.youtube.com/embed/-sEJzKGy5vE"
                            title="How to Make Chukauni (Nepali Yogurt & Potato Salad) - Easy Indian Recipe"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>

                {/* Related Recipes */}
                <section className="related-recipes">
                    <h2>Related Vegetarian Recipes</h2>

                    <p className="related-recipes-intro">
                        If you enjoyed this Chukauni (Nepali Yogurt & Potato Salad),
                        you may also like these delicious vegetarian recipes:
                    </p>

                    <Row className="g-4">

                        {/* Aloo Gobi */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/aloogobi.jpg"
                                    alt="Aloo Gobi - Indian potato and cauliflower curry"
                                    fluid
                                    rounded
                                />
                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">Aloo Gobi</h3>
                                    <p className="recipe-card-description">
                                        A classic Indian potato and cauliflower curry
                                        made with aromatic spices.
                                    </p>
                                </div>
                                <Link to="/aloogobi/" className="view-recipe-btn">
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
                                    alt="Dal Makhani - creamy Indian lentil curry"
                                    fluid
                                    rounded
                                />
                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">Dal Makhani</h3>
                                    <p className="recipe-card-description">
                                        A creamy and comforting Indian lentil dish
                                        cooked with aromatic spices.
                                    </p>
                                </div>
                                <Link to="/dalmakhani/" className="view-recipe-btn">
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
                                    alt="Saag Paneer - Indian spinach and paneer curry"
                                    fluid
                                    rounded
                                />
                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">Saag Paneer</h3>
                                    <p className="recipe-card-description">
                                        Tender paneer cooked with leafy greens and
                                        flavorful Indian spices.
                                    </p>
                                </div>
                                <Link to="/saagpaneer/" className="view-recipe-btn">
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
                                    alt="Besan Curry - Indian gram flour curry"
                                    fluid
                                    rounded
                                />
                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">Besan Curry</h3>
                                    <p className="recipe-card-description">
                                        A flavorful Indian curry made with gram flour,
                                        yogurt, and aromatic spices.
                                    </p>
                                </div>
                                <Link to="/besan/" className="view-recipe-btn">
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

export default Potatosalad;