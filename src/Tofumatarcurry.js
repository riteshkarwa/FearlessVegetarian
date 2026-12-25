
import React from "react";
import { Helmet } from "react-helmet";
import { Container, Row, Col, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowRight,
    faCookieBite,
    faUtensils,
    faClock
} from "@fortawesome/free-solid-svg-icons";

export default function TofuMatarCurry() {
    return (
        <Container className="py-5 recipe-page tofu-matar-page">

            <Helmet>
                <meta charSet="utf-8" />
                <title>
                    Tofu Matar Masala Curry | Tofu and Peas in Creamy Cashew Gravy |
                    Fearless Vegetarian
                </title>

                <link
                    rel="canonical"
                    href="https://fearlessvegetarian.netlify.app/tofumatarcurry/"
                />

                <meta
                    name="description"
                    content="Make delicious Tofu Matar Masala Curry with golden pan-fried tofu, green peas, and a creamy cashew gravy. An easy, flavorful vegetarian curry perfect for serving with roti or rice."
                />

                <meta
                    name="keywords"
                    content="Tofu Matar Masala, Tofu Matar Curry, tofu and peas curry, Indian tofu recipe, vegan Indian curry, cashew gravy, vegetarian curry, tofu recipes, green peas curry, Fearless Vegetarian"
                />

                <meta
                    property="og:title"
                    content="Tofu Matar Masala Curry | Fearless Vegetarian"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://fearlessvegetarian.netlify.app/tofumatarcurry/"
                />
                <meta
                    property="og:description"
                    content="A delicious Indian tofu curry made with green peas, golden tofu, and a rich, creamy cashew gravy."
                />
                <meta
                    property="og:image"
                    content="https://fearlessvegetarian.netlify.app/tofumatarcurry.jpg"
                />
            </Helmet>

            {/* Recipe Introduction */}
            <section className="recipe-intro">
                <h1>Tofu Matar Masala Curry (Tofu and Green Peas in Creamy Cashew Gravy)</h1>

                <p>
                    Tofu Matar Masala is a delicious Indian-inspired curry made with
                    golden pan-fried tofu and tender green peas simmered in a rich,
                    creamy cashew gravy. The tofu is lightly seasoned with garlic and
                    red chili powder before being pan-fried, giving it a flavorful
                    golden exterior.
                </p>

                <p>
                    The smooth gravy combines cashews, onions, tomatoes, ginger,
                    garlic, green chilies, and aromatic Indian spices. This comforting
                    vegetarian curry is easy to prepare and pairs wonderfully with
                    roti, naan, paratha, or steamed rice. It is a satisfying homemade
                    meal full of flavor and texture.
                </p>
            </section>


            {/* Recipe Information */}
            <div className="recipe-time-info">

                <div className="recipe-time-item">
                    <span className="material-symbols-outlined">
                        restaurant
                    </span>
                    <strong className="recipe-time-value">3–4</strong>
                    <span className="recipe-time-label">Servings</span>
                </div>

                <div className="recipe-time-item">
                    <FontAwesomeIcon icon={faClock} />
                    <strong className="recipe-time-value">15 min</strong>
                    <span className="recipe-time-label">Prep Time</span>
                </div>

                <div className="recipe-time-item">
                    <FontAwesomeIcon icon={faClock} />
                    <strong className="recipe-time-value">25 min</strong>
                    <span className="recipe-time-label">Cook Time</span>
                </div>

                <div className="recipe-time-item">
                    <FontAwesomeIcon icon={faUtensils} />
                    <strong className="recipe-time-value">40 min</strong>
                    <span className="recipe-time-label">Total Time</span>
                </div>

            </div>

            {/* Ingredients */}
            <section className="ingredients">
                <h2>Ingredients</h2>

                <h3>For the Tofu</h3>
                <ul className="ingredient-list">
                    <li><FontAwesomeIcon icon={faCookieBite} /> 14 oz firm tofu, cut into cubes</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 2 garlic cloves, minced or crushed</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1/2 teaspoon red chili powder</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> Salt to taste</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1 to 2 tablespoons cooking oil</li>
                </ul>

                <h3>For the Cashew Gravy</h3>
                <ul className="ingredient-list">
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1/3 cup cashews</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1 medium onion, roughly chopped</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 2 medium tomatoes, roughly chopped</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 2 green chilies</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 4 garlic cloves</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1 inch fresh ginger</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> Water as needed for boiling and blending</li>
                </ul>

                <h3>For the Curry</h3>
                <ul className="ingredient-list">
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1 cup green peas, fresh or frozen</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1 tablespoon cooking oil</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1/2 teaspoon cumin seeds</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1/2 teaspoon turmeric powder</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1 teaspoon coriander powder</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1/2 teaspoon red chili powder, or to taste</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1/2 teaspoon garam masala</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> 1 teaspoon kasuri methi (dried fenugreek leaves)</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> Salt to taste</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> Fresh cilantro, chopped, for garnish</li>
                    <li><FontAwesomeIcon icon={faCookieBite} /> Water as needed to adjust gravy consistency</li>
                </ul>
            </section>

            {/* Instructions */}
            <section className="recipe-instructions">
                <h2>Instructions</h2>

                <h3>Prepare the Tofu</h3>
                <ol>
                    <li>
                        Cut the firm tofu into bite-sized cubes.
                    </li>
                    <li>
                        Place the tofu cubes in warm salted water for 5 to 10 minutes.
                        This helps soften the tofu and season it lightly.
                    </li>
                    <li>
                        Drain the tofu and gently pat it dry with a clean kitchen towel
                        or paper towels.
                    </li>
                    <li>
                        Add minced garlic, red chili powder, and a little salt. Toss
                        gently so the tofu is evenly coated.
                    </li>
                    <li>
                        Heat oil in a pan over medium heat. Add the tofu cubes and
                        pan-fry until golden on the sides. Remove and set aside.
                    </li>
                </ol>

                <h3>Prepare the Cashew Gravy</h3>
                <ol>
                    <li>
                        Add the cashews, chopped onion, tomatoes, green chilies,
                        garlic, and ginger to a saucepan.
                    </li>
                    <li>
                        Add enough water to help cook the ingredients. Bring to a
                        gentle boil and cook until the onions, tomatoes, and cashews
                        become soft.
                    </li>
                    <li>
                        Turn off the heat and allow the mixture to cool slightly.
                    </li>
                    <li>
                        Transfer the mixture to a blender and blend until completely
                        smooth and creamy. Add a little water if needed.
                    </li>
                </ol>

                <h3>Prepare the Tofu Matar Curry</h3>
                <ol>
                    <li>
                        Heat oil in a pan over medium heat. Add cumin seeds and allow
                        them to sizzle.
                    </li>
                    <li>
                        Add turmeric powder, coriander powder, and red chili powder.
                        Stir briefly over low heat so the spices release their aroma.
                    </li>
                    <li>
                        Pour in the prepared cashew gravy. Mix well and cook for
                        several minutes, stirring occasionally.
                    </li>
                    <li>
                        Add the green peas and mix them into the gravy. Cover and
                        cook until the peas are tender. Add a little water if the
                        gravy becomes too thick.
                    </li>
                    <li>
                        Gently add the pan-fried tofu cubes and stir carefully to
                        coat them with the masala.
                    </li>
                    <li>
                        Add garam masala and crushed kasuri methi. Mix gently and
                        simmer for another 3 to 5 minutes so the flavors combine.
                    </li>
                    <li>
                        Taste and adjust the salt and spices as needed.
                    </li>
                    <li>
                        Garnish with freshly chopped cilantro and turn off the heat.
                    </li>
                </ol>

                <h3>Serve and Enjoy</h3>
                <p>
                    Serve this creamy Tofu Matar Masala Curry hot with roti, naan,
                    paratha, or steamed basmati rice. Enjoy!
                </p>
            </section>

            {/* Recipe Image */}
            <div className="recipe-main-image text-center my-4">
                <Image
                    src="/tofumatarcurry.png"
                    alt="Tofu Matar Masala Curry with green peas in creamy cashew gravy"
                    fluid
                    rounded
                />
            </div>

            {/* Recipe Video */}
            <section className="recipe-video">
                <h2>Tofu Matar Masala Curry Preparation Video</h2>

                <div className="ratio ratio-16x9">
                    <iframe
                        src="https://www.youtube.com/embed/9VoX7KNquqw"
                        title="Tofu Matar Masala Curry Recipe"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    ></iframe>
                </div>
            </section>

            {/* Related Recipes */}
            <section className="related-recipes">
                <h2>Related Vegetarian Recipes</h2>

                <p className="related-recipes-intro">
                    If you enjoyed this delicious Tofu Matar Masala Curry, you may
                    also like these flavorful vegetarian recipes:
                </p>

                <Row className="g-4">

                    {/* Saag Paneer */}
                    <Col xs={12} sm={6} md={4}>
                        <article className="recipe-card h-100">
                            <Image
                                src="/saagpaneer.jpg"
                                alt="Indian Saag Paneer curry"
                                fluid
                            />
                            <div className="recipe-card-content">
                                <h3 className="recipe-card-title">Saag Paneer</h3>
                                <p className="recipe-card-description">
                                    A comforting Indian curry made with creamy spinach
                                    and aromatic spices.
                                </p>
                            </div>
                            <Link to="/saagpaneer/" className="view-recipe-btn">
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
                                alt="Indian Aloo Gobi potato and cauliflower curry"
                                fluid
                            />
                            <div className="recipe-card-content">
                                <h3 className="recipe-card-title">Aloo Gobi</h3>
                                <p className="recipe-card-description">
                                    A classic Indian dish featuring potatoes,
                                    cauliflower, and flavorful spices.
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
                                alt="Creamy Indian Dal Makhani"
                                fluid
                            />
                            <div className="recipe-card-content">
                                <h3 className="recipe-card-title">Dal Makhani</h3>
                                <p className="recipe-card-description">
                                    A rich and hearty lentil curry cooked with
                                    traditional Indian spices.
                                </p>
                            </div>
                            <Link to="/dalmakhani/" className="view-recipe-btn">
                                <span>View Recipe</span>
                                <FontAwesomeIcon icon={faArrowRight} />
                            </Link>
                        </article>
                    </Col>

                </Row>
            </section>

        </Container>
    );
}
