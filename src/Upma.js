import React, { Component } from "react";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import YouTube from 'react-youtube';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { faCarrot } from "@fortawesome/free-solid-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import RecipeSchema from "./RecipeSchema";

class Upma extends Component {
  render() {

    const relatedRecipes = [
      {
        title: "Pav Bhaji",
        image: "/pavbhaji.jpg",
        alt: "Mumbai-style Pav Bhaji",
        description:
          "A popular Mumbai street food made with a flavorful mashed vegetable curry served with buttery toasted pav.",
        link: "/pavbhaji"
      },
      {
        title: "Couscous",
        image: "/couscous.jpg",
        alt: "Easy and flavorful Couscous",
        description:
          "A delicious and easy couscous dish prepared with fresh ingredients and simple seasonings.",
        link: "/couscous"
      },
      {
        title: "Aloo Gobi",
        image: "/aloogobi.jpg",
        alt: "Indian Aloo Gobi",
        description:
          "A classic North Indian curry made with potatoes, cauliflower, and aromatic Indian spices.",
        link: "/aloogobi"
      }
    ];


    return (
      <div className="recipe-page">
        <RecipeSchema
          name="Easy South Indian Upma Recipe"
          description="Learn how to make South Indian Upma with rava, also known as semolina or suji, urad dal, cashews, onions, curry leaves, ginger, and green chilies. This easy vegetarian breakfast is flavorful and simple to prepare."
          image="https://fearlessvegetarian.netlify.app/upma.jpg"
          url="https://fearlessvegetarian.netlify.app/upma/"
          prepTime="PT10M"
          cookTime="PT20M"
          totalTime="PT30M"
          recipeYield="2 servings"
          recipeCategory="Breakfast"
          recipeCuisine="South Indian"
          keywords="South Indian Upma, Rava Upma, Suji Upma, Semolina Upma, Easy Upma Recipe, Indian Vegetarian Breakfast"
          ingredients={[
            "2 tablespoons olive oil",
            "1 teaspoon mustard seeds",
            "1 teaspoon cumin seeds",
            "8 to 10 curry leaves",
            "10 to 12 cashews",
            "1 teaspoon urad dal",
            "1 cup finely chopped onion",
            "1 teaspoon finely chopped green chilies",
            "1 cup rava (semolina or cream of wheat)",
            "1 teaspoon finely chopped ginger",
            "2 1/2 cups water",
            "Salt to taste",
            "2 tablespoons chopped coriander leaves"
          ]}
          instructions={[
            "Add the rava to a non-stick pan and roast over medium-low heat, stirring frequently until fragrant and dry. Do not allow it to turn brown. Transfer to a plate.",
            "Heat olive oil in the same pan. Add mustard seeds and allow them to crackle.",
            "Add cumin seeds and urad dal. Fry until the urad dal begins to turn slightly brown.",
            "Add cashews and fry until lightly golden.",
            "Add chopped onions and sauté until soft and translucent.",
            "Add green chilies, ginger, and curry leaves. Mix and sauté briefly.",
            "Pour in the water and add salt to taste. Bring the water to a rolling boil.",
            "Reduce the heat to low. Gradually add the roasted rava in batches, stirring continuously to prevent lumps.",
            "Once all the rava is incorporated, cover the pan and steam for 2 to 3 minutes over low heat.",
            "Turn off the heat and let the upma rest for about 5 minutes.",
            "Garnish with chopped coriander leaves and serve warm."
          ]}
        />
        {/* SEO Metadata */}
        <Helmet>
          <meta charSet="utf-8" />

          <title>
            Easy South Indian Upma Recipe | Rava Upma | Fearless Vegetarian
          </title>

          <meta
            name="description"
            content="Learn how to make South Indian Upma with rava, urad dal, cashews, onions, curry leaves, ginger, and green chilies. This easy vegetarian breakfast is flavorful and simple to prepare."
          />

          <meta
            name="keywords"
            content="South Indian Upma, Rava Upma, Suji Upma, Semolina Upma, Easy Upma Recipe, Indian Vegetarian Breakfast"
          />

          <link
            rel="canonical"
            href="https://fearlessvegetarian.netlify.app/upma/"
          />

          <meta
            property="og:title"
            content="Easy South Indian Upma Recipe | Rava Upma"
          />

          <meta
            property="og:description"
            content="Make delicious South Indian Upma with rava, urad dal, cashews, onions, curry leaves, ginger, and green chilies."
          />

          <meta property="og:type" content="article" />

          <meta
            property="og:url"
            content="https://fearlessvegetarian.netlify.app/upma/"
          />

          <meta
            property="og:image"
            content="https://fearlessvegetarian.netlify.app/upma.jpg"
          />

          <meta property="og:site_name" content="Fearless Vegetarian" />

          <meta name="twitter:card" content="summary_large_image" />

          <meta
            name="twitter:title"
            content="Easy South Indian Upma Recipe | Rava Upma"
          />

          <meta
            name="twitter:description"
            content="A flavorful South Indian breakfast made with rava, cashews, urad dal, onions, and aromatic spices."
          />

          <meta
            name="twitter:image"
            content="https://fearlessvegetarian.netlify.app/upma.jpg"
          />
        </Helmet>


        {/* Recipe Introduction */}
        <section className="recipe-intro">

          <h1>Easy South Indian Upma Recipe</h1>

          <p>
            Upma is a flavorful, savory, and popular South Indian
            breakfast made with rava, also known as semolina, suji,
            or cream of wheat. It is traditionally cooked with urad
            dal, cashews, onions, curry leaves, ginger, green chilies,
            and aromatic spices for a simple yet satisfying meal.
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
            <strong className="recipe-time-value">30 min</strong>
            <span className="recipe-time-label">Total Time</span>
          </div>

        </div>


        {/* Ingredients */}
        <section className="ingredients">

          <h2>Ingredients</h2>

          <ul className="ingredient-list">

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              2 tablespoons olive oil
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              1 teaspoon mustard seeds
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              1 teaspoon cumin seeds
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              8 to 10 curry leaves
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              10 to 12 cashews
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              1 teaspoon urad dal (hulled and split black gram)
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              1 cup finely chopped onion
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              1 teaspoon finely chopped green chilies
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              1 cup rava, also called cream of wheat, farina,
              or semolina flour
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              1 teaspoon finely chopped ginger
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              2 1/2 cups water
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              Salt to taste
            </li>

            <li>
              <FontAwesomeIcon
                icon={faCarrot}
                className="ingredient-icon"
              />
              2 tablespoons chopped coriander leaves (cilantro)
            </li>

          </ul>

        </section>


        {/* Instructions */}
        <section className="instructions">

          <h2>Instructions</h2>

          <ol>

            <li>
              Heat a non-stick pan. Add 1 cup of rava, also known
              as cream of wheat, farina, or semolina flour.
            </li>

            <li>
              Roast the rava over medium-low heat, stirring often
              to ensure that it cooks evenly.
            </li>

            <li>
              Continue roasting until the rava becomes fragrant
              and starts to look dry, separate, and slightly
              crisp. Make sure the rava does not turn brown.
            </li>

            <li>
              Once the rava becomes fragrant and dry, turn off
              the heat. Transfer the roasted rava to a plate and
              set aside.
            </li>

            <li>
              In the same pan, heat 2 tablespoons of olive oil.
            </li>

            <li>
              Add 1 teaspoon of mustard seeds. When the seeds
              begin to crackle, they are ready.
            </li>

            <li>
              Add 1 teaspoon of cumin seeds and 1 teaspoon of
              urad dal.
            </li>

            <li>
              Stir frequently and fry until the urad dal begins
              to turn slightly brown.
            </li>

            <li>
              Immediately add 10 to 12 cashews and fry over low
              to medium-low heat until lightly golden.
            </li>

            <li>
              Add 1 cup of finely chopped onions.
            </li>

            <li>
              Sauté the onions until they become soft and
              translucent.
            </li>

            <li>
              Add 1 teaspoon of chopped green chilies, 1 teaspoon
              of chopped ginger, and 8 to 10 curry leaves.
            </li>

            <li>
              Mix well and sauté for a few seconds.
            </li>

            <li>
              Add 2 1/2 cups of water to the mixture.
            </li>

            <li>
              Add salt to taste. Mix well and check the seasoning.
              The water should taste slightly salty.
            </li>

            <li>
              Increase the heat to medium-high and bring the water
              to a rolling boil.
            </li>

            <li>
              Once the water reaches a rolling boil, reduce the
              heat to low. Add the roasted rava gradually in 4 to
              5 batches, stirring after each addition.
            </li>

            <li>
              After adding each batch, stir immediately so that the
              rava mixes evenly with the water and does not form
              lumps.
            </li>

            <li>
              Continue adding the remaining rava in batches,
              stirring well after each addition.
            </li>

            <li>
              Once all the rava has been added, stir thoroughly.
              The rava will absorb the water, swell, and cook.
            </li>

            <li>
              Cover the pan and allow the upma to steam for 2 to
              3 minutes over low heat.
            </li>

            <li>
              Turn off the heat and allow the upma to cool for
              about 5 minutes.
            </li>

            <li>
              Finally, add about 2 tablespoons of chopped
              coriander leaves. Add more if desired.
            </li>

          </ol>

        </section>


        {/* Final Product */}
        <section className="recipe-image-section">

          <h2>South Indian Upma</h2>

          <Image
            src="/upma.jpg"
            alt="Flavorful South Indian Upma served as a savory breakfast"
            fluid
            thumbnail
            rounded
            loading="lazy"
            className="recipe-image-ricebeans mx-auto d-block"
          />

        </section>

        {/* Preparation Video */}
        <section>
          <h2>Upma Preparation Video</h2>
          <div className="youtube-container">
            <YouTube
              videoId="_gl_nFzJYz0"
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

        {/* You May Also Like */}
        <section className="you-may-also-like">

          <h2>You May Also Like</h2>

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

      </div>
    );
  }
}

export default Upma;