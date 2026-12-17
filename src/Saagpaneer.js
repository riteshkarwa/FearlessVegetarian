import React, { Component } from "react";
import Image from 'react-bootstrap/Image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-regular-svg-icons';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import RecipeSchema from "./RecipeSchema";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

class Saagpaneer extends Component {
    render() {

        return (
            <div className="recipe-page">
                <RecipeSchema
                    name="Saag Paneer Recipe"
                    description="Creamy North Indian spinach curry made with paneer, fresh spinach, cilantro, mint, and aromatic spices."
                    image="https://fearlessvegetarian.netlify.app/saagpaneer.jpg"
                    url="https://fearlessvegetarian.netlify.app/saagpaneer"
                    prepTime="PT20M"
                    cookTime="PT40M"
                    totalTime="PT60M"
                    recipeYield="2 Servings"
                    ingredients={[
                        "2 tablespoons olive oil",
                        "1 packet paneer",
                        "1 onion",
                        "2 tomatoes",
                        "1 box baby spinach",
                        "2 cups cilantro leaves",
                        "1 cup mint leaves",
                        "2 pieces ginger",
                        "5 cloves",
                        "1 tablespoon coriander powder",
                        "1 tablespoon garam masala",
                        "1 teaspoon cumin powder",
                        "1/2 teaspoon Kitchen King spice",
                        "Amchoor powder",
                        "Turmeric powder",
                        "Red chili powder",
                        "Salt"
                    ]}
                    instructions={[
                        "Blend spinach, cilantro, mint, tomatoes, onion, ginger, garlic, and cloves into a puree.",
                        "Heat oil in a pot and add the puree.",
                        "Add coriander powder, turmeric, chili powder, and other spices.",
                        "Cook for 10 minutes.",
                        "Cut paneer into cubes and add to the gravy.",
                        "Cook for another 10 minutes.",
                        "Add salt, garam masala, Kitchen King spice, and amchoor powder.",
                        "Serve hot with naan, roti, or rice."
                    ]}
                />
                <Helmet>
                    <meta charSet="utf-8" />

                    <title>
                        Saag Paneer Recipe (Indian Spinach & Paneer Curry) | Fearless Vegetarian
                    </title>

                    <link
                        rel="canonical"
                        href="https://fearlessvegetarian.netlify.app/saagpaneer"
                    />

                    <meta
                        name="description"
                        content="Easy Saag Paneer recipe made with fresh spinach, paneer, cilantro, mint, and aromatic Indian spices. This creamy North Indian spinach curry is perfect with naan, roti, or rice."
                    />

                    <meta
                        name="keywords"
                        content="saag paneer recipe, spinach paneer curry, Indian spinach curry, palak paneer recipe, North Indian recipes, homemade saag paneer, vegetarian Indian curry, paneer recipes, spinach and cheese curry, Fearless Vegetarian"
                    />

                    <meta
                        property="og:title"
                        content="Saag Paneer Recipe (Indian Spinach & Paneer Curry)"
                    />

                    <meta
                        property="og:description"
                        content="Creamy Saag Paneer made with spinach, paneer, cilantro, mint, and Indian spices. A classic North Indian vegetarian favorite."
                    />

                    <meta
                        property="og:image"
                        content="https://fearlessvegetarian.netlify.app/saagpaneer.jpg"
                    />

                    <meta
                        property="og:url"
                        content="https://fearlessvegetarian.netlify.app/saagpaneer"
                    />

                    <meta property="og:type" content="article" />
                    <meta property="og:site_name" content="Fearless Vegetarian" />

                    <meta name="twitter:card" content="summary_large_image" />
                </Helmet>
                <h1>
                    Saag Paneer Recipe (Indian Spinach & Paneer Curry)
                </h1>
                <p>
                    Saag Paneer is a classic North Indian vegetarian dish made with fresh spinach,
                    paneer (Indian cottage cheese), cilantro, mint, and aromatic spices.
                    This creamy and nutritious curry is packed with flavor and pairs perfectly
                    with naan, roti, or steamed rice.
                </p>
                <h2>Health Benefits of Saag Paneer</h2>

                <p>
                    Spinach is rich in iron, vitamin K, folate, and antioxidants, while paneer
                    provides high-quality protein and calcium. Together, they create a nutritious
                    vegetarian meal that is both satisfying and flavorful.
                </p>
                <h2>What to Serve with Saag Paneer</h2>

                <p>
                    Saag Paneer tastes best with garlic naan, tandoori roti, whole wheat chapati,
                    jeera rice, or plain basmati rice. For a complete Indian meal, pair it with
                    Dal Makhani, cucumber raita, and a fresh salad.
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
                        <strong className="recipe-time-value">60 min</strong>
                        <span className="recipe-time-label">Total Cooking Time</span>
                    </div>
                </div>
                <div className="ingredients"><h2>Ingredients</h2>
                    <ol>
                        <li>2 tablespoon olive oil</li>
                        <li>1 tablespoon coriander powder </li>
                        <li>1/8 teaspoon tumeric powder</li>
                        <li>1/8 teaspoon red chili powder</li>
                        <li>1 whole Swad Paneer packet</li>
                        <li>1 teaspoon cumin powder</li>
                        <li>1 tablespoon Garam Masala spice found in Indian store</li>
                        <li>Salt as per taste</li>
                        <li>1 onion</li>
                        <li>1/8 teaspoon Amchoor Powder - Dried Mango Powder found in Indian Store</li>
                        <li>1/2 teaspoon Kitchen King Spice found in Indian Store</li>
                        <li>5 piece of cloves</li>
                        <li>2 small piece of ginger peeled</li>
                        <li>1 small box of baby spinach </li>
                        <li>2 cups of fresh cilantro levaes plucked</li>
                        <li>1 cup of mint leaves</li>
                        <li>2 Whole Tomatoes </li>
                    </ol>
                </div>
                <h2>All the ingredients ready to be put into a blender to make the gravy for the dish</h2>
                <Image
                    src="/saag_prep.jpg"
                    alt="Saag Paneer recipe made with spinach and Indian cottage cheese served in a bowl"
                    fluid
                    rounded
                    thumbnail
                    loading="lazy"
                    className="recipe-image"
                />
                <div className="ingredients">
                    <h2>Instructions</h2>
                    <ol>
                        <li>Take 2 tablespoon olive oil in a non stick pot and heat it up.</li>
                        <li>Add pieces of ginger, whole garlic, cilantro leaves, Baby Spinach,  Mint leaves, 2 tomatoes, 1 onion,  5 pieces of clove in a mixer or food processor and turn it
                            into a fine puree.
                        </li>
                        <li>Add the onion tomato spinach puree to the non stick pot with oil heated up.</li>
                        <li>Add all the  spices to the above  puree: ginger powder, onion powder, coriander powder, chili powder(you can start with adding very
                            little in the beginning and add more towards the end of the dish), tumeric powder, curry powder.</li>
                        <li>Cover the pot with a lid and let it cook.</li>
                        <li>Let the spices cook for around 10 min.</li>
                        <li>Cut Paneer into small square pieces and add it to the pot</li>
                        <li>Cook the Paneer for about 10 minutes. Constantly stir the Paneer to mix it well with onion tomato spinach puree which
                            will act as a gravy for the curry.</li>
                        <li>Add salt as per taste.</li>
                        <li>Add little bit of Kitchen King Masala Spice, Garam Masala powder and Amchoor powder all of them can be found in Indian Grocery Store.</li>
                        <li>That is it your curry is ready. You can enjoy it with Garlic Naan or Roti(Indian bread less calories compared to Naan)</li>
                    </ol>
                </div>
                <h2>Final Product</h2>
                <Image
                    src="/saagpaneer.jpg"
                    alt="Saag Paneer recipe made with spinach and Indian cottage cheese served in a bowl"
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
                            src="https://www.youtube.com/embed/fm5ChBHNK4M"
                            title="How to Make Aloo Gobi - Traditional Indian Recipe"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    </div>
                </section>

                {/* Related Vegetarian Recipes */}
                <div className="related-recipes" style={{ marginTop: "40px" }}>
                    <h2>Related Vegetarian Recipes</h2>

                    <p className="related-recipes-intro">
                        If you enjoyed this Saag Paneer recipe, you may also like these
                        delicious vegetarian recipes:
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
                                    <h3 className="recipe-card-title">
                                        Dal Makhani
                                    </h3>

                                    <p className="recipe-card-description">
                                        A rich and creamy North Indian lentil curry made
                                        with black lentils and aromatic spices.
                                    </p>
                                </div>

                                <Link to="/dalmakhani" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                        {/* Aloo Gobi */}
                        <Col xs={12} sm={6} md={4}>
                            <article className="recipe-card h-100">
                                <Image
                                    src="/aloogobi.jpg"
                                    alt="Aloo Gobi"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Aloo Gobi
                                    </h3>

                                    <p className="recipe-card-description">
                                        A classic Indian curry made with potatoes,
                                        cauliflower, and flavorful spices.
                                    </p>
                                </div>

                                <Link to="/aloogobi" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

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
                                        A comforting Punjabi curry prepared with
                                        kidney beans in a flavorful tomato gravy.
                                    </p>
                                </div>

                                <Link to="/rajmah" className="view-recipe-btn">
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
                                    <h3 className="recipe-card-title">
                                        Besan Curry
                                    </h3>

                                    <p className="recipe-card-description">
                                        A traditional Indian curry made with gram flour,
                                        yogurt, and aromatic spices.
                                    </p>
                                </div>

                                <Link to="/besan" className="view-recipe-btn">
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
                                    alt="Masoor Dal Lentil Curry"
                                    fluid
                                    rounded
                                />

                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-title">
                                        Masoor Dal (Lentil Curry)
                                    </h3>

                                    <p className="recipe-card-description">
                                        A comforting red lentil curry cooked with
                                        tomatoes and traditional Indian spices.
                                    </p>
                                </div>

                                <Link to="/lentil" className="view-recipe-btn">
                                    <span>View Recipe</span>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </article>
                        </Col>

                    </Row>
                </div>
            </div>
        );
    }
}

export default Saagpaneer;