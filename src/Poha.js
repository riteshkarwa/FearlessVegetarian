
import React, { Component } from "react";
import Image from "react-bootstrap/Image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { faCarrot, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Helmet } from "react-helmet";
import RecipeSchema from "./RecipeSchema";
import { Link } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

class Poha extends Component {
  render() {

    return (
      <div className="recipe-page">

        {/* Recipe Structured Data */}
        <RecipeSchema
          name="Traditional Indian Poha Recipe (Flattened Rice Breakfast)"
          description="Learn how to make traditional Indian Poha with flattened rice, potatoes, peanuts, onions, curry leaves, and aromatic spices. A quick and flavorful vegetarian breakfast ready in 35 minutes."
          image="https://fearlessvegetarian.netlify.app/poha.jpg"
          url="https://fearlessvegetarian.netlify.app/poha/"
          prepTime="PT15M"
          cookTime="PT20M"
          totalTime="PT35M"
          recipeYield="2 Servings"
          recipeCategory="Breakfast"
          recipeCuisine="Indian"
          keywords="Poha Recipe, Indian Breakfast, Flattened Rice Recipe, Kanda Poha, Maharashtrian Poha, Vegetarian Breakfast"
          video="https://www.youtube.com/watch?v=2FO9-kIQs20"
          videoUploadDate="2023-07-28"
          ingredients={[
            "1.5 cups thick poha (flattened rice)",
            "2 tablespoons olive oil",
            "1 large potato, diced",
            "2 tablespoons peanuts",
            "1 onion, finely chopped",
            "1 teaspoon chopped green chilies",
            "8–9 curry leaves",
            "1/2 teaspoon mustard seeds",
            "1/2 teaspoon cumin seeds",
            "1/4 teaspoon turmeric powder",
            "1 teaspoon sugar",
            "1 teaspoon salt",
            "2–3 tablespoons chopped cilantro",
            "Fresh lemon juice for serving"
          ]}
          instructions={[
            "Rinse the thick poha gently in water and drain well.",
            "Dry roast the peanuts until crisp and set aside.",
            "Heat olive oil and sauté the diced potatoes until tender.",
            "Add mustard seeds and cumin seeds until they splutter.",
            "Add chopped onions and sauté until translucent.",
            "Add green chilies and curry leaves.",
            "Mix in the roasted peanuts.",
            "Add turmeric, salt, and sugar.",
            "Gently fold in the rinsed poha.",
            "Cover and steam on low heat for 2 minutes.",
            "Garnish with chopped cilantro.",
            "Serve hot with fresh lemon juice."
          ]}
          nutrition={{
            calories: "290 calories",
            carbohydrateContent: "42 g",
            proteinContent: "8 g",
            fatContent: "10 g",
            fiberContent: "5 g",
            sugarContent: "4 g",
            sodiumContent: "520 mg"
          }}
        />

        {/* SEO Metadata */}
        <Helmet>
          <meta charSet="utf-8" />

          <title>
            Poha Recipe | Easy Indian Flattened Rice Breakfast | Fearless Vegetarian
          </title>

          <link
            rel="canonical"
            href="https://fearlessvegetarian.netlify.app/poha/"
          />

          <meta
            name="description"
            content="Learn how to make traditional Indian Poha with flattened rice, potatoes, peanuts, onions, curry leaves, and aromatic spices. A quick and flavorful vegetarian breakfast ready in 35 minutes."
          />

          <meta
            name="keywords"
            content="Poha recipe, Indian breakfast, flattened rice recipe, Kanda Poha, Maharashtrian Poha, vegetarian breakfast, easy Indian breakfast, potato poha, Fearless Vegetarian"
          />

          <meta
            name="robots"
            content="index, follow, max-image-preview:large"
          />

          <meta
            property="og:title"
            content="Poha Recipe | Easy Indian Flattened Rice Breakfast"
          />

          <meta
            property="og:description"
            content="Make traditional Indian Poha with flattened rice, potatoes, peanuts, curry leaves, and aromatic spices. A quick and delicious vegetarian breakfast."
          />

          <meta property="og:type" content="article" />

          <meta
            property="og:url"
            content="https://fearlessvegetarian.netlify.app/poha/"
          />

          <meta
            property="og:image"
            content="https://fearlessvegetarian.netlify.app/poha.jpg"
          />

          <meta
            property="og:site_name"
            content="Fearless Vegetarian"
          />
        </Helmet>

        {/* Recipe Introduction */}
        <section className="recipe-intro">

          <h1>Traditional Indian Poha Recipe (Flattened Rice Breakfast)</h1>

          <p>
            Poha is a popular Indian breakfast dish made with flattened
            rice, potatoes, peanuts, curry leaves, and aromatic spices.
            This quick, nutritious, and flavorful recipe is perfect
            for busy mornings.
          </p>

          <p>
            Poha is one of India's most beloved breakfast dishes
            because it is quick to prepare, light yet filling, and
            packed with comforting flavors. Whether you're making
            it for a weekday breakfast or a leisurely weekend brunch,
            this traditional recipe is a family favorite.
          </p>

          <h2>Health Benefits of Poha</h2>

          <p>
            Poha provides carbohydrates for energy. Peanuts add
            healthy fats and protein, while potatoes and curry
            leaves contribute vitamins, minerals, and dietary fiber.
            It makes a satisfying breakfast when enjoyed as part
            of a balanced diet.
          </p>

        </section>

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
            <strong className="recipe-time-value">35 min</strong>
            <span className="recipe-time-label">Total Time</span>
          </div>

        </div>

        {/* Ingredients */}
        <section className="ingredients">

          <h2>Ingredients</h2>

          <ul className="ingredient-list">

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1.5 cups (Poha) thick variety flattened rice, easily found in Indian grocery stores
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1 teaspoon sugar or as required
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1 teaspoon salt
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1/4 teaspoon turmeric powder (ground turmeric)
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              2 tablespoons peanuts
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1/2 teaspoon mustard seeds
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1/2 teaspoon cumin seeds
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1 whole large potato or 2 small potatoes, chopped into cubes
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1 teaspoon green chilies, finely chopped
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1 onion, finely chopped
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              8 to 9 curry leaves
            </li>

            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              2 to 3 tablespoons chopped coriander leaves (cilantro)
            </li>

          </ul>

        </section>

        {/* Instructions */}
        <section className="ingredients">

          <h2>Instructions</h2>

          <ol>

            <li>
              Take 1.5 cups of thick or medium-thick Poha
              (flattened rice). Rinse it in clean running water
              in a strainer or colander three times. Rinsing
              softens the rice as it absorbs water. Avoid
              over-rinsing, as this can make it mushy.
            </li>

            <li>
              Dry roast 2 tablespoons of peanuts in a heavy pan
              over medium-low heat until crunchy. Stir often
              for even roasting.
            </li>

            <li>
              Peel one medium to large potato and chop it into
              small cubes. In the same pan, heat 2 to 2.5
              tablespoons of olive oil. Sauté the potatoes
              until tender.
            </li>

            <li>
              Add 1/2 teaspoon mustard seeds to the hot oil.
              If there is no oil left, add a little olive oil
              and heat gently.
            </li>

            <li>
              When the mustard seeds splutter, add 1/2 teaspoon
              cumin seeds.
            </li>

            <li>
              When the cumin seeds splutter, add 1/3 cup finely
              chopped onions. Sauté until they soften and become
              translucent.
            </li>

            <li>
              Add 8 to 9 curry leaves, 1 teaspoon chopped green
              chilies, and the roasted peanuts. Mix well over
              low heat.
            </li>

            <li>
              Add the rinsed Poha (flattened rice).
            </li>

            <li>
              Mix gently with the other ingredients.
            </li>

            <li>
              Add the cooked potatoes and mix well. Cover the
              pan with a lid and steam the Poha for about
              2 minutes over low heat. Remove the lid and
              adjust salt and sugar if needed.
            </li>

            <li>
              Garnish with 2 to 3 tablespoons of chopped coriander.
            </li>

            <li>
              Mix gently.
            </li>

            <li>
              Your Poha is ready. Squeeze fresh lemon juice
              over it before serving.
            </li>

          </ol>

        </section>

        {/* Final Product */}
        <section className="final-product">

          <h2>Final Product</h2>

          <Image
            src="/poha.jpg"
            alt="Traditional Indian poha made with flattened rice, potatoes, peanuts, and curry leaves"
            fluid
            thumbnail
            rounded
            loading="lazy"
            className="recipe-image-ricebeans mx-auto d-block"
          />

        </section>

        {/* Preparation Video */}
        <section className="preparation-video">
          <h2>Poha Preparation Video</h2>

          <div className="ratio ratio-1x1 video-container">
            <iframe
              src="https://www.youtube.com/embed/2FO9-kIQs20"
              title="How to Make Poha - Traditional Indian Breakfast Recipe"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        {/* Related Vegetarian Breakfast Recipes */}
        <section className="you-may-also-like">

          <h2>Related Vegetarian Breakfast Recipes</h2>

          <p className="related-recipes-intro">
            If you enjoyed this Poha recipe, you may also enjoy
            these delicious vegetarian breakfast and healthy meal ideas.
          </p>

          <Row className="g-4">

            {/* Avocado Toast */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">

                <Image
                  src="/avocado.jpg"
                  alt="Avocado Toast"
                  fluid
                  rounded
                  loading="lazy"
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Avocado Toast
                  </h3>

                  <p className="recipe-card-description">
                    Creamy avocado spread over crispy toast
                    for a simple, nutritious, and satisfying
                    vegetarian breakfast.
                  </p>
                </div>

                <Link to="/avocado" className="view-recipe-btn">
                  <span>View Recipe</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>

              </article>
            </Col>

            {/* Bombay Masala Vegetable Sandwich */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">

                <Image
                  src="/masalasandwich.png"
                  alt="Bombay Masala Vegetable Sandwich"
                  fluid
                  rounded
                  loading="lazy"
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Bombay Masala Vegetable Sandwich
                  </h3>

                  <p className="recipe-card-description">
                    A flavorful Indian-style vegetable
                    sandwich filled with spiced potatoes
                    and fresh vegetables.
                  </p>
                </div>

                <Link to="/masalasandwich" className="view-recipe-btn">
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
                    quinoa, moong dal, and aromatic spices.
                  </p>
                </div>

                <Link to="/quinoamoongdal" className="view-recipe-btn">
                  <span>View Recipe</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>

              </article>
            </Col>

            {/* Middle Eastern Couscous Salad */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">

                <Image
                  src="/couscousbalsamic.jpg"
                  alt="Middle Eastern Couscous Salad"
                  fluid
                  rounded
                  loading="lazy"
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Middle Eastern Couscous Salad
                  </h3>

                  <p className="recipe-card-description">
                    A fresh and colorful couscous salad
                    packed with vegetables and herbs.
                  </p>
                </div>

                <Link to="/couscousbalsamic" className="view-recipe-btn">
                  <span>View Recipe</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>

              </article>
            </Col>

            {/* Chukauni */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">

                <Image
                  src="/potatosalad.png"
                  alt="Chukauni Nepali Yogurt Potato Salad"
                  fluid
                  rounded
                  loading="lazy"
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Chukauni – Nepali Yogurt Potato Salad
                  </h3>

                  <p className="recipe-card-description">
                    A refreshing Nepali potato salad made
                    with creamy yogurt, herbs, and spices.
                  </p>
                </div>

                <Link to="/potatosalad" className="view-recipe-btn">
                  <span>View Recipe</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>

              </article>
            </Col>

            {/* Homemade Instant Pot Yogurt */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">

                <Image
                  src="/yogurt.jpg"
                  alt="Homemade Instant Pot Yogurt"
                  fluid
                  rounded
                  loading="lazy"
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Homemade Instant Pot Yogurt
                  </h3>

                  <p className="recipe-card-description">
                    Creamy, smooth homemade yogurt
                    prepared easily using an Instant Pot.
                  </p>
                </div>

                <Link to="/yogurt" className="view-recipe-btn">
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

export default Poha;
