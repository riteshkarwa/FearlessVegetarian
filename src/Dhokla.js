
import React, { Component } from "react";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import YouTube from "react-youtube";
import MediaQuery from "react-responsive";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { faUtensils } from "@fortawesome/free-solid-svg-icons";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import RecipeSchema from "./RecipeSchema";

class Dhokla extends Component {
    render() {
        const optsDesktop = {
            height: "720",
            width: "100%",
            playerVars: {
                origin: "https://fearlessvegetarian.netlify.app",
                rel: 0
            }
        };

        const optsMobile = {
            height: "550",
            width: "100%",
            playerVars: {
                origin: "https://fearlessvegetarian.netlify.app",
                rel: 0
            }
        };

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

        const relatedRecipes = [
            {
                title: "Poha Breakfast",
                description:
                    "A popular Indian breakfast made with flattened rice, onions, and aromatic spices.",
                image: "/poha.jpg",
                alt: "Indian poha breakfast",
                link: "/poha"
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

                    <link
                        rel="canonical"
                        href="https://fearlessvegetarian.netlify.app/dhokla/"
                    />

                    <meta
                        property="og:title"
                        content="Khaman Dhokla Recipe | Soft and Spongy Gujarati Snack"
                    />

                    <meta
                        property="og:description"
                        content="Make soft and spongy Gujarati Khaman Dhokla with chickpea flour, ginger, green chilies, and a delicious tempering."
                    />

                    <meta property="og:type" content="article" />

                    <meta
                        property="og:url"
                        content="https://fearlessvegetarian.netlify.app/dhokla/"
                    />

                    <meta
                        property="og:image"
                        content="https://fearlessvegetarian.netlify.app/dhokla.jpg"
                    />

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
                        content="https://fearlessvegetarian.netlify.app/dhokla.jpg"
                    />
                </Helmet>

                {/* Recipe Structured Data */}
                <RecipeSchema
                    name="Soft and Spongy Khaman Dhokla"
                    description="An easy Gujarati-style Khaman Dhokla made with chickpea flour, ginger, green chilies, and a flavorful mustard seed tempering."
                    image="https://fearlessvegetarian.netlify.app/dhokla.jpg"
                    url="https://fearlessvegetarian.netlify.app/dhokla/"
                    prepTime="PT15M"
                    cookTime="PT30M"
                    totalTime="PT45M"
                    recipeYield="2 servings"
                    recipeCategory="Snack"
                    recipeCuisine="Gujarati"
                    keywords="Khaman Dhokla, Dhokla Recipe, Gujarati Snack, Besan Dhokla, Indian Vegetarian Snack"
                    ingredients={ingredients}
                    instructions={[
                        "Mix cooking oil, sugar, turmeric powder, hing, ginger, and green chili in a blender.",
                        "Add chickpea flour and water. Blend until a smooth batter forms.",
                        "Allow the batter to rest for 10 minutes.",
                        "Add baking soda just before steaming and mix quickly.",
                        "Pour the batter into a greased steaming tray.",
                        "Steam for 15 to 20 minutes or until the dhokla is cooked through.",
                        "Allow the dhokla to cool before cutting it into pieces.",
                        "Heat oil in a pan and add mustard seeds and curry leaves for the tempering.",
                        "Add green chilies and water mixed with salt and sugar.",
                        "Pour the tempering evenly over the dhokla pieces and serve."
                    ]}
                />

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
                <section className="recipe-info">

                    <Row className="cooktimerow">
                        <Col>
                            <span className="material-symbols-outlined">
                                restaurant_menu
                            </span>{" "}
                            Yields: 2 Servings
                        </Col>
                    </Row>

                    <Row className="cooktimerow">
                        <Col>
                            <FontAwesomeIcon icon={faClock} />{" "}
                            Total Time: 45 minutes
                        </Col>
                    </Row>

                </section>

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
                        <li>
                            Add cooking oil, sugar, turmeric powder,
                            hing, ginger, and green chili to a blender.
                        </li>
                        <li>
                            Add chickpea flour and water. Blend
                            everything into a smooth batter.
                        </li>
                        <li>
                            Allow the batter to rest for 10 minutes.
                        </li>
                        <li>
                            Add baking soda just before steaming
                            and mix quickly.
                        </li>
                    </ol>

                    <h3>Steam the Dhokla</h3>

                    <ol>
                        <li>
                            Grease a steaming tray and pour the
                            prepared batter into it.
                        </li>
                        <li>
                            Steam for 15 to 20 minutes until the
                            dhokla is cooked through.
                        </li>
                        <li>
                            Insert a toothpick into the center.
                            If it comes out clean, the dhokla is ready.
                        </li>
                        <li>
                            Allow it to cool before cutting into
                            individual pieces.
                        </li>
                    </ol>

                    <h3>Prepare the Tempering</h3>

                    <ol>
                        <li>
                            Heat oil in a small pan.
                        </li>
                        <li>
                            Add mustard seeds and allow them
                            to crackle.
                        </li>
                        <li>
                            Add curry leaves and green chilies.
                        </li>
                        <li>
                            Add water mixed with salt and sugar
                            as described in your recipe.
                        </li>
                        <li>
                            Pour the tempering evenly over the
                            dhokla pieces.
                        </li>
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
                        className="recipe-image mx-auto d-block"
                    />
                </section>

                {/* Preparation Video */}
                <section className="recipe-video">
                    <h2>Khaman Dhokla Preparation Video</h2>

                    <div>
                        <MediaQuery maxWidth={767}>
                            <YouTube
                                videoId="QLktjdbHpWs"
                                opts={optsMobile}
                            />
                        </MediaQuery>

                        <MediaQuery minWidth={768}>
                            <YouTube
                                videoId="QLktjdbHpWs"
                                opts={optsDesktop}
                            />
                        </MediaQuery>
                    </div>
                </section>

                {/* Related Recipes - Card Layout */}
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

                                    <h3>{recipe.title}</h3>

                                    <p>{recipe.description}</p>

                                    <Link
                                        to={recipe.link}
                                        className="btn btn-primary"
                                    >
                                        View Recipe
                                    </Link>

                                </article>
                            </Col>
                        ))}
                    </Row>
                </section>

                {/* Related Articles */}
                <section className="related-articles my-5">
                    <h2 className="mb-3">Related Articles</h2>

                    <p className="mb-4">
                        Explore more cooking tips, Indian food traditions,
                        and vegetarian guides from Fearless Vegetarian.
                    </p>

                    <Row className="g-4">

                        <Col md={6}>
                            <div className="related-article-card h-100 p-3 border rounded">
                                <h5>Essential Indian Spices Every Kitchen Should Have</h5>
                                <p>
                                    Discover the essential spices that bring authentic
                                    Indian flavors and aroma to everyday cooking.
                                </p>
                                <Link to="/articles/essentialindianspices/">
                                    Read Article →
                                </Link>
                            </div>
                        </Col>

                        <Col md={6}>
                            <div className="related-article-card h-100 p-3 border rounded">
                                <h5>Benefits of Cooking at Home</h5>
                                <p>
                                    Learn how preparing meals at home can make
                                    everyday eating more enjoyable.
                                </p>
                                <Link to="/articles/cookingathome/">
                                    Read Article →
                                </Link>
                            </div>
                        </Col>

                        <Col md={6}>
                            <div className="related-article-card h-100 p-3 border rounded">
                                <h5>Where to Begin Your Vegetarian Journey</h5>
                                <p>
                                    Explore simple ways to get started with
                                    vegetarian cooking and eating.
                                </p>
                                <Link to="/articles/wheretobegin/">
                                    Read Article →
                                </Link>
                            </div>
                        </Col>

                        <Col md={6}>
                            <div className="related-article-card h-100 p-3 border rounded">
                                <h5>Why Cooking Can Feel Frustrating</h5>
                                <p>
                                    Understand common cooking challenges and
                                    discover ways to make cooking easier.
                                </p>
                                <Link to="/articles/thingsthatmakecookingfrustrating/">
                                    Read Article →
                                </Link>
                            </div>
                        </Col>

                    </Row>

                    <div className="text-center mt-4">
                        <Link to="/articles/" className="btn btn-outline-success">
                            Explore All Articles
                        </Link>
                    </div>
                </section>

            </div>
        );
    }
}

export default Dhokla;
