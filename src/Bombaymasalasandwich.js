
import React, { Component } from "react";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Helmet } from "react-helmet";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCookieBite } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import RecipeSchema from "./RecipeSchema";

class Bombaymasalasandwich extends Component {
  render() {
    const relatedRecipes = [
      {
        title: "Avocado Toast",
        image: "/avocado.jpg",
        alt: "Avocado Toast",
        description:
          "Creamy avocado spread over crispy toast for a simple, nutritious, and satisfying vegetarian meal.",
        link: "/avocado"
      },
      {
        title: "Chukauni – Nepali Yogurt Potato Salad",
        image: "/potatosalad.png",
        alt: "Chukauni Nepali Yogurt Potato Salad",
        description:
          "A refreshing Nepali potato salad made with creamy yogurt, herbs, and aromatic spices.",
        link: "/potatosalad"
      },
      {
        title: "Middle Eastern Couscous Salad",
        image: "/couscousbalsamic.jpg",
        alt: "Middle Eastern Couscous Salad",
        description:
          "A fresh and colorful couscous salad packed with vegetables, herbs, and Mediterranean-inspired flavors.",
        link: "/couscousbalsamic"
      },
      {
        title: "Couscous Black Bean Bowl",
        image: "/couscousblackbeanbowl.png",
        alt: "Couscous Black Bean Bowl",
        description:
          "A wholesome bowl combining fluffy couscous, hearty black beans, and fresh vegetables.",
        link: "/couscousblackbeanbowl"
      },
      {
        title: "Quinoa Moong Dal Khichdi",
        image: "/quinoamoongdal.jpg",
        alt: "Quinoa Moong Dal Khichdi",
        description:
          "A wholesome one-pot meal made with quinoa, protein-rich moong dal, and aromatic spices.",
        link: "/quinoamoongdal"
      },
      {
        title: "Homemade Instant Pot Yogurt",
        image: "/yogurt.jpg",
        alt: "Homemade Instant Pot Yogurt",
        description:
          "Creamy, smooth, and homemade yogurt prepared easily using an Instant Pot.",
        link: "/yogurt"
      }
    ];

    const ingredients = [
      "2 slices bread (white or brown)",
      "2 medium potatoes, boiled and mashed",
      "Butter for toasting",
      "1 small onion, sliced into rings",
      "1 small capsicum, sliced",
      "1/2 teaspoon ginger-garlic paste",
      "1/2 cup fresh cilantro chutney",
      "1 green chili, finely chopped",
      "1/2 teaspoon turmeric powder",
      "1/2 teaspoon red chili powder",
      "1/2 teaspoon garam masala",
      "1/2 teaspoon cumin seeds",
      "1 tablespoon oil",
      "Salt to taste",
      "Optional: cucumber slices",
      "Optional: tomato slices",
      "Optional: beetroot slices",
      "Optional: grated cheese"
    ];

    return (
      <div className="recipe-page">

        <RecipeSchema
          name="Bombay Masala Vegetable Sandwich"
          description="Bombay Masala Vegetable Sandwich, also known as Mumbai Street Style Sandwich, made with bread, spiced potato masala, green chutney, onions, capsicum, and aromatic Indian spices. A crispy and flavorful vegetarian sandwich perfect for breakfast, snacks, or tea time."
          image="https://fearlessvegetarian.netlify.app/masalasandwich.png"
          url="https://fearlessvegetarian.netlify.app/masalasandwich/"
          prepTime="PT20M"
          cookTime="PT10M"
          totalTime="PT30M"
          recipeYield="1 Serving"
          ingredients={ingredients}
        />

        <Helmet>
          <meta charSet="utf-8" />
          <title>
            Bombay Masala Vegetable Sandwich Recipe | Mumbai Street Style
          </title>
          <link
            rel="canonical"
            href="https://fearlessvegetarian.netlify.app/masalasandwich/"
          />
          <meta
            name="description"
            content="Make a delicious Bombay Masala Vegetable Sandwich with spiced potato filling, fresh vegetables, and cilantro chutney. An easy Mumbai street-style vegetarian sandwich."
          />
          <meta
            name="keywords"
            content="Bombay sandwich, Bombay masala sandwich, Mumbai street style sandwich, Indian vegetarian sandwich, potato sandwich, chutney sandwich, Indian breakfast recipe, vegetarian snacks"
          />
          <meta
            property="og:title"
            content="Bombay Masala Vegetable Sandwich Recipe"
          />
          <meta property="og:type" content="website" />
          <meta
            property="og:url"
            content="https://fearlessvegetarian.netlify.app/masalasandwich/"
          />
          <meta
            property="og:image"
            content="https://fearlessvegetarian.netlify.app/masalasandwich.png"
          />
          <meta
            property="og:description"
            content="Enjoy a delicious Mumbai street-style Bombay Masala Vegetable Sandwich layered with spiced potatoes, fresh vegetables, and flavorful green chutney."
          />
        </Helmet>

        <h1>Bombay Masala Vegetable Sandwich Recipe</h1>

        <p>
          Bombay Masala Vegetable Sandwich, also known as Mumbai
          Sandwich, is a delicious Indian vegetarian sandwich
          packed with layers of fresh vegetables, flavorful spices,
          and refreshing cilantro chutney. This popular Indian
          street-style sandwich is colorful, satisfying, and easy
          to make. It is perfect for breakfast, an afternoon snack,
          or a light meal.
        </p>

        <p>
          The sandwich combines a flavorful spiced potato filling
          with onions, capsicum, and fresh chutney between slices
          of bread. Toast it until golden and crispy for a
          delicious homemade version of this Mumbai street-food
          favorite.
        </p>

        <section className="recipe-section">
          <h2>Ingredients for Bombay Masala Sandwich</h2>

          <p>
            Here are the ingredients you need to prepare this
            delicious Bombay Masala Vegetable Sandwich.
          </p>

          <ul className="ingredients-list">
            {ingredients.map((ingredient, index) => (
              <li key={index}>
                <FontAwesomeIcon
                  icon={faCookieBite}
                  className="ingredient-icon"
                />
                {ingredient}
              </li>
            ))}
          </ul>
        </section>

        <section className="recipe-section">
          <h2>How to Make Bombay Masala Vegetable Sandwich</h2>

          <h3>Step 1: Prepare the Potato Masala</h3>

          <ol>
            <li>
              Heat oil in a pan over medium heat. Add cumin
              seeds and allow them to sizzle.
            </li>
            <li>
              Add chopped onions and ginger-garlic paste.
              Sauté until the onions become soft and lightly
              golden.
            </li>
            <li>
              Add capsicum and green chili. Cook for about
              2 to 3 minutes.
            </li>
            <li>
              Add turmeric powder, red chili powder,
              garam masala, and salt. Mix well.
            </li>
            <li>
              Add the boiled and mashed potatoes. Mix
              everything together and cook for another
              2 to 3 minutes.
            </li>
            <li>
              Garnish with fresh cilantro and allow the
              potato mixture to cool slightly.
            </li>
          </ol>

          <h3>Step 2: Assemble the Sandwich</h3>

          <ol>
            <li>
              Spread butter on one side of each bread slice.
            </li>
            <li>
              Spread cilantro chutney over the inside of
              the bread slices.
            </li>
            <li>
              Add a generous layer of prepared potato masala.
            </li>
            <li>
              Arrange sliced onions, capsicum, and any
              optional vegetables on top.
            </li>
            <li>
              Add grated cheese if desired and cover with
              the second bread slice.
            </li>
          </ol>

          <h3>Step 3: Toast the Sandwich</h3>

          <ol>
            <li>
              Place the assembled sandwich in a sandwich
              maker or grill pan.
            </li>
            <li>
              Toast until the bread becomes golden brown
              and crispy.
            </li>
            <li>
              Remove carefully, cut into halves or triangles,
              and serve hot with extra cilantro chutney.
            </li>
          </ol>
        </section>

        <section className="recipe-section">
          <h2>Tips for Making the Best Bombay Masala Sandwich</h2>

          <ul>
            <li>
              Use freshly prepared cilantro chutney for
              the best flavor.
            </li>
            <li>
              Make sure the potato filling is not too watery
              so the bread stays crisp.
            </li>
            <li>
              Add cucumber, tomato, or beetroot for extra
              freshness and color.
            </li>
            <li>
              Toast the sandwich until golden and serve
              immediately for the best texture.
            </li>
          </ul>
        </section>

        <section className="recipe-section">
          <h2>Final Product</h2>
          <Image
            src="/masalasandwich.png"
            alt="Bombay Masala Vegetable Sandwich with spiced potato filling, green chutney, and fresh vegetables"
            fluid
            rounded
            thumbnail
            loading="lazy"
            className="recipe-image-ricebeans mx-auto d-block"
          />
        </section>

        <section className="preparation-video">
          <h2>Bombay Masala Sandwich Video</h2>

          <div className="ratio ratio-16x9 video-container">
            <iframe
              src="https://www.youtube.com/embed/tzsISscoET0"
              title="How to Make Bombay Masala Vegetable Sandwich"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        <section className="you-may-also-like">
          <h2>Related Vegetarian Recipes</h2>

          <p className="related-recipes-intro">
            Looking for more vegetarian breakfast, snack, and
            meal ideas? Try these flavorful and easy-to-make
            vegetarian recipes.
          </p>

          <Row className="g-4">
            {relatedRecipes.map((recipe, index) => (
              <Col xs={12} sm={6} md={4} key={index}>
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

export default Bombaymasalasandwich;
