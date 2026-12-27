
import React, { Component } from "react";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import YouTube from "react-youtube";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { faUtensils, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

class Dhokla extends Component {
    render() {
        const pageUrl = "https://fearlessvegetarian.netlify.app/dhokla/";
        const recipeImage =
            "https://fearlessvegetarian.netlify.app/dhokla.jpg";

        const ingredients = [
            "1 cup chickpea flour (besan)",
            "2 tablespoons cooking oil",
            "1 teaspoon citric acid",
            "3/4 teaspoon baking soda",
            "Salt to taste",
            "1/4 teaspoon hing (asafoetida)",
            "1/4 teaspoon turmeric powder",
            "3 teaspoons sugar",
            "1 to 1.5 inch ginger",
            "1 green chili",
            "Mustard seeds for tempering (quantity as needed)",
            "Curry leaves for tempering (quantity as needed)",
            "Green chilies for tempering (quantity as needed)",
            "Water as needed for the batter and tempering"
        ];

        const instructions = [
            "Add cooking oil, sugar, turmeric powder, hing, ginger, and green chili to a blender.",
            "Add chickpea flour and water. Blend everything into a smooth batter.",
            "Allow the batter to rest for 10 minutes.",
            "Add baking soda just before steaming and mix quickly.",
            "Grease a steaming tray and pour the prepared batter into it.",
            "Steam for 15 to 20 minutes until the dhokla is cooked through.",
            "Insert a toothpick into the center. If it comes out clean, the dhokla is ready.",
            "Allow it to cool before cutting into individual pieces.",
            "Heat oil in a small pan.",
            "Add mustard seeds and allow them to crackle.",
            "Add curry leaves and green chilies.",
            "Add water mixed with salt and sugar as described in your recipe.",
            "Pour the tempering evenly over the dhokla pieces."
        ];

        const recipeSchema = {
            "@context": "https://schema.org",
            "@type": "Recipe",
            "name": "Soft and Spongy Khaman Dhokla",
            "description":
                "An easy Gujarati-style Khaman Dhokla made with chickpea flour, ginger, green chilies, and a flavorful mustard seed tempering.",
            "image": [recipeImage],
            "url": pageUrl,
            "author": {
                "@type": "Organization",
                "name": "Fearless Vegetarian"
            },
            "prepTime": "PT15M",
            "cookTime": "PT30M",
            "totalTime": "PT45M",
            "recipeYield": "2 servings",
            "recipeCategory": "Snack",
            "recipeCuisine": "Gujarati",
            "keywords":
                "Khaman Dhokla, Dhokla Recipe, Gujarati Snack, Besan Dhokla, Indian Vegetarian Snack",
            "recipeIngredient": ingredients,
            "recipeInstructions": instructions.map((step) => ({
                "@type": "HowToStep",
                "text": step
            }))
        };

        const relatedRecipes = [
            {
                title: "Poha Breakfast",
                description:
                    "A popular Indian breakfast made with flattened rice, onions, and aromatic spices.",
                image: "/poha.jpg",
                alt: "Indian poha breakfast",
                link: "/poha/"
            },
            {
                title: "Curd Rice",
                description:
                    "A comforting South Indian rice dish mixed with yogurt and a flavorful tempering.",
                image: "/curdrice.jpg",
                alt: "South Indian curd rice",
                link: "/curdrice"
            },
            {
                title: "Bombay Masala Sandwich",
                description:
                    "A delicious Indian sandwich filled with vegetables and flavorful green chutney.",
                image: "/masalasandwich.png",
                alt: "Bombay masala sandwich",
                link: "/masalasandwich"
            },
            {
                title: "Mushroom Masala",
                description:
                    "A flavorful Indian mushroom curry cooked with aromatic spices.",
                image: "/mushroom.jpg",
                alt: "Indian mushroom masala curry",
                link: "/mushroom"
            }
        ];

        return (
            <div className="recipe-page">

                {/* SEO Metadata */}
                <Helmet>
                    <meta charSet="utf-8" />

                    <title>
                        Khaman Dhokla Recipe | Soft and Spongy Gujarati Snack | Fearless Vegetarian
                    </title>

                    <meta
                        name="description"
                        content="Learn how to make soft and spongy Gujarati Khaman Dhokla with chickpea flour, ginger, green chilies, and a flavorful mustard seed tempering. An easy vegetarian snack."
                    />

                    <meta
                        name="keywords"
                        content="Khaman Dhokla Recipe, Dhokla Recipe, Gujarati Dhokla, Besan Dhokla, Instant Khaman, Steamed Chickpea Snack, Indian Vegetarian Snacks"
                    />

                    <link rel="canonical" href={pageUrl} />

                    <meta
                        property="og:title"
                        content="Khaman Dhokla Recipe | Soft and Spongy Gujarati Snack"
                    />

                    <meta
                        property="og:description"
                        content="Make soft and spongy Gujarati Khaman Dhokla with chickpea flour, ginger, green chilies, and a delicious tempering."
                    />

                    <meta property="og:type" content="article" />

                    <meta property="og:url" content={pageUrl} />

                    <meta property="og:image" content={recipeImage} />

                    <meta
                        property="og:site_name"
                        content="Fearless Vegetarian"
                    />

                    <meta
                        name="twitter:card"
                        content="summary_large_image"
                    />

                    <meta
                        name="twitter:title"
                        content="Khaman Dhokla Recipe | Fearless Vegetarian"
                    />

                    <meta
                        name="twitter:description"
                        content="A soft, spongy, and flavorful Gujarati Khaman Dhokla made with chickpea flour."
                    />

                    <meta
                        name="twitter:image"
                        content={recipeImage}
                    />

                    {/* Recipe Structured Data */}
                    <script type="application/ld+json">
                        {JSON.stringify(recipeSchema)}
                    </script>
                </Helmet>

                {/* Recipe Introduction */}
                <section className="recipe-intro">
                    <h1>Soft and Spongy Khaman Dhokla Recipe</h1>

                    <p>
                        Khaman Dhokla is a soft, fluffy, and spongy
                        Gujarati snack made with chickpea flour,
                        also known as besan. This popular Indian
                        vegetarian snack has a mildly tangy flavor
                        and a light, airy texture.
                    </p>

                    <p>
                        The batter is prepared with chickpea flour,
                        ginger, green chilies, and spices. It is
                        steamed until soft and finished with a
                        flavorful tempering of mustard seeds,
                        curry leaves, and green chilies. Enjoy
                        Khaman Dhokla as a breakfast, tea-time
                        snack, or light meal.
                    </p>
                </section>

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
                <section className="ingredients">
                    <h2>Ingredients</h2>

                    <ul className="ingredient-list">
                        {ingredients.map((item, index) => (
                            <li key={index}>
                                <FontAwesomeIcon
                                    icon={faUtensils}
                                    className="ingredient-icon"
                                />{" "}
                                {item}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Instructions */}
                <section className="instructions">
                    <h2>Instructions</h2>

                    <h3>Prepare the Batter</h3>

                    <ol>
                        {instructions.slice(0, 4).map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>

                    <h3>Steam the Dhokla</h3>

                    <ol>
                        {instructions.slice(4, 8).map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>

                    <h3>Prepare the Tempering</h3>

                    <ol>
                        {instructions.slice(8).map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>
                </section>

                {/* Final Product */}
                <section className="recipe-image-section">
                    <h2>Gujarati Khaman Dhokla</h2>

                    <Image
                        src="/dhokla.jpg"
                        alt="Soft and spongy Gujarati Khaman Dhokla pieces"
                        fluid
                        thumbnail
                        rounded
                        loading="lazy"
                        className="recipe-image-ricebeans mx-auto d-block"
                    />
                </section>

                {/* Preparation Video */}
                <section>
                    <h2>Khaman Dhokla Preparation Video</h2>
                    <div className="youtube-container">
                        <YouTube
                            videoId="QLktjdbHpWs"
                            opts={{
                                width: "100%",
                                height: "500",
                                playerVars: {
                                    autoplay: 0
                                }
                            }}
                        />
                    </div>
                </section>

                {/* Related Recipes */}
                <section className="you-may-also-like">
                    <h2>Related Vegetarian Recipes</h2>

                    <Row className="g-4">
                        {relatedRecipes.map((recipe, index) => (
                            <Col
                                xs={12}
                                sm={6}
                                md={4}
                                key={index}
                            >
                                <article className="recipe-card h-100">
                                    <Image
                                        src={recipe.image}
                                        alt={recipe.alt}
                                        fluid
                                        rounded
                                        thumbnail
                                        loading="lazy"
                                    />

                                    <div className="recipe-card-content">
                                        <h3 className="recipe-card-title">
                                            {recipe.title}
                                        </h3>

                                        <p className="recipe-card-description">
                                            {recipe.description}
                                        </p>
                                    </div>

                                    <Link
                                        to={recipe.link}
                                        className="view-recipe-btn"
                                    >
                                        <span>View Recipe</span>
                                        <FontAwesomeIcon icon={faArrowRight} />
                                    </Link>
                                </article>
                            </Col>
                        ))}
                    </Row>
                </section>

                {/* Related Articles */}
                <section className="related-articles my-5">

                    <div className="related-articles-header mb-4">
                        <span className="section-eyebrow">EXPLORE & LEARN</span>
                        <h2>Related Articles</h2>
                        <p>
                            Discover helpful cooking tips, Indian food traditions,
                            and practical guides to make vegetarian cooking
                            easier and more enjoyable.
                        </p>
                    </div>

                    <Row className="g-4">

                        <Col xs={12} sm={6} lg={6}>
                            <article className="related-article-card h-100">
                                <div className="related-article-content">
                                    <span className="article-category">Cooking Guide</span>
                                    <h3>Essential Indian Spices Every Kitchen Should Have</h3>
                                    <p>
                                        Discover the essential spices used in Indian cooking,
                                        their unique flavors, and how to use them in
                                        everyday recipes.
                                    </p>
                                    <Link
                                        to="/articles/essentialindianspices/"
                                        className="read-article-btn"
                                    >
                                        Read Article <span className="article-arrow">→</span>
                                    </Link>
                                </div>
                            </article>
                        </Col>

                        <Col xs={12} sm={6} lg={6}>
                            <article className="related-article-card h-100">
                                <div className="related-article-content">
                                    <span className="article-category">Healthy Living</span>
                                    <h3>Benefits of Cooking at Home</h3>
                                    <p>
                                        Learn how homemade meals can help you save money,
                                        enjoy fresh ingredients, and develop healthier
                                        everyday habits.
                                    </p>
                                    <Link
                                        to="/articles/cookingathome/"
                                        className="read-article-btn"
                                    >
                                        Read Article <span className="article-arrow">→</span>
                                    </Link>
                                </div>
                            </article>
                        </Col>

                        <Col xs={12} sm={6} lg={6}>
                            <article className="related-article-card h-100">
                                <div className="related-article-content">
                                    <span className="article-category">Vegetarian Lifestyle</span>
                                    <h3>Where to Begin Your Vegetarian Journey</h3>
                                    <p>
                                        Explore practical tips, beginner-friendly recipes,
                                        and simple ways to become more confident
                                        with vegetarian cooking.
                                    </p>
                                    <Link
                                        to="/articles/wheretobegin/"
                                        className="read-article-btn"
                                    >
                                        Read Article <span className="article-arrow">→</span>
                                    </Link>
                                </div>
                            </article>
                        </Col>

                        <Col xs={12} sm={6} lg={6}>
                            <article className="related-article-card h-100">
                                <div className="related-article-content">
                                    <span className="article-category">Cooking Tips</span>
                                    <h3>Why Cooking Can Feel Frustrating</h3>
                                    <p>
                                        Explore common kitchen challenges and discover
                                        simple ways to make everyday cooking easier
                                        and more enjoyable.
                                    </p>
                                    <Link
                                        to="/articles/thingsthatmakecookingfrustrating/"
                                        className="read-article-btn"
                                    >
                                        Read Article <span className="article-arrow">→</span>
                                    </Link>
                                </div>
                            </article>
                        </Col>

                    </Row>

                    <div className="text-center mt-5">
                        <Link
                            to="/articles/"
                            className="explore-articles-btn"
                        >
                            Explore All Articles <span>→</span>
                        </Link>
                    </div>

                </section>

            </div>
        );
    }
}

export default Dhokla;
