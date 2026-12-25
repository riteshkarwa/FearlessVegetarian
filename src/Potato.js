import React, { Component } from "react";
import Image from 'react-bootstrap/Image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-regular-svg-icons';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { faCarrot, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import RecipeSchema from "./RecipeSchema";

class Potato extends Component {
  render() {
    return (
      <div className="recipe-page">

        {/* ✅ SEO Schema */}
        <RecipeSchema
          name="Spiced Indian Potatoes"
          description="Easy Indian spiced potatoes cooked with aromatic spices, onions, and herbs. A quick vegan comfort food side dish."
          image="https://fearlessvegetarian.netlify.app/anytimepotato.jpg"
          url="https://fearlessvegetarian.netlify.app/potato"
          prepTime="PT10M"
          cookTime="PT30M"
          totalTime="PT40M"
          recipeYield="2 Servings"
          ingredients={[
            "4 medium potatoes, diced",
            "1/2 onion, chopped",
            "1 tablespoon coriander powder",
            "1 teaspoon cumin powder",
            "1 teaspoon ginger powder",
            "1 teaspoon onion powder",
            "1 tablespoon curry powder",
            "1/4 teaspoon turmeric powder",
            "1/4 teaspoon red chili powder",
            "Salt as per taste",
            "2 tablespoons olive oil"
          ]}
        />

        <Helmet>
          <meta charSet="utf-8" />
          <title>Spiced Indian Potatoes Recipe | Easy Vegan Comfort Food | Fearless Vegetarian</title>
          <link rel="canonical" href="https://fearlessvegetarian.netlify.app/potato/" />

          <meta
            name="description"
            content="Easy Indian spiced potatoes cooked with aromatic spices and onions. A quick vegan comfort food perfect for any meal."
          />

          <meta
            name="keywords"
            content="spiced potatoes, Indian potato recipe, vegan potato curry, plant based potatoes, Indian spices, easy potato dish"
          />

          <meta property="og:title" content="Spiced Indian Potatoes – Easy Vegan Comfort Food" />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://fearlessvegetarian.netlify.app/potato/" />
          <meta property="og:image" content="https://fearlessvegetarian.netlify.app/anytimepotato.jpg" />
          <meta property="og:description" content="Quick and flavorful Indian spiced potatoes made with aromatic spices and onions." />
        </Helmet>

        {/* Recipe Introduction */}
        <section className="recipe-intro">
          <h1>Spiced Indian Potatoes (Easy Vegan Comfort Food)</h1>

          <p>
            These easy spiced Indian potatoes are a delicious and comforting dish
            made with tender potatoes, sautéed onions, and a blend of aromatic
            Indian spices. Each bite is packed with savory flavors and a gentle
            touch of heat, making this recipe perfect for busy weeknight meals.
            Serve them as a flavorful side dish, enjoy them with roti or paratha,
            or pair them with rice and dal for a satisfying vegetarian meal.
            Naturally vegan and made with simple pantry ingredients, these
            Indian-style potatoes are easy to prepare and full of homemade flavor.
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
            <strong className="recipe-time-value">40 min</strong>
            <span className="recipe-time-label">Total Cooking Time</span>
          </div>
        </div>

        <div className="ingredients">Ingredients</div>
        <ul className="ingredient-list">
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            4 medium potatoes, diced</li>
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            1/2 onion, finely chopped</li>
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            1 tablespoon coriander powder</li>
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            1 teaspoon cumin powder</li>
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            1 teaspoon ginger powder</li>
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            1 teaspoon onion powder</li>
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            1 tablespoon curry powder</li>
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            1/4 teaspoon turmeric powder</li>
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            1/4 teaspoon red chili powder</li>
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            Salt as per taste</li>
          <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
            2 tablespoons olive oil</li>
        </ul>

        <div className="ingredients"><h3>Instructions</h3>
          <ol>
            <li>Heat olive oil in a pan over medium heat.</li>
            <li>Add diced potatoes and sauté for 2–3 minutes.</li>
            <li>Cover and cook for 10–15 minutes until slightly soft.</li>
            <li>Add chopped onions and cook until translucent.</li>
            <li>Add all spices and mix well.</li>
            <li>Cook uncovered for 10–15 minutes, stirring occasionally.</li>
            <li>Adjust salt and seasoning.</li>
            <li>Serve hot with roti, rice, or as a side dish.</li>
          </ol>
        </div>

        <h2>Final Product</h2>
        <Image
          src="/anytimepotato.jpg"
          alt="Spiced Indian potatoes"
          fluid
          rounded
          thumbnail
          loading="lazy"
          className="recipe-image"
        />
        {/* You May Also Like */}
        <section className="related-recipes">
          <h2>You May Also Like</h2>

          <p className="related-recipes-intro">
            Explore more comforting vegetarian recipes from Fearless Vegetarian.
            These flavorful and satisfying dishes are perfect for everyday meals.
          </p>

          <Row className="g-4">

            {/* Creamy Potato Curry */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">
                <Image
                  src="/potatocapsicum.jpg"
                  alt="Creamy Potato Curry in Cashew Pepper Gravy"
                  fluid
                  rounded
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Creamy Potato Curry in Cashew Pepper Gravy
                  </h3>

                  <p className="recipe-card-description">
                    Tender potatoes cooked in a rich and creamy cashew
                    pepper gravy with aromatic Indian spices.
                  </p>
                </div>

                <Link to="/potatocapsicum" className="view-recipe-btn">
                  <span>View Recipe</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </article>
            </Col>

            {/* Shahi Paneer */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">
                <Image
                  src="/paneer.jpg"
                  alt="Shahi Paneer Creamy Indian Cottage Cheese Curry"
                  fluid
                  rounded
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Shahi Paneer – Creamy Indian Cottage Cheese Curry
                  </h3>

                  <p className="recipe-card-description">
                    Soft paneer cooked in a rich, creamy, and mildly
                    spiced Indian gravy for a delicious vegetarian meal.
                  </p>
                </div>

                <Link to="/paneer" className="view-recipe-btn">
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
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Quinoa Moong Dal Khichdi
                  </h3>

                  <p className="recipe-card-description">
                    A wholesome one-pot meal made with nutritious quinoa,
                    protein-rich moong dal, and aromatic Indian spices.
                  </p>
                </div>

                <Link to="/quinoamoongdal" className="view-recipe-btn">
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
                  alt="Cabbage Curry Patta Gobi"
                  fluid
                  rounded
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Cabbage Curry (Patta Gobi)
                  </h3>

                  <p className="recipe-card-description">
                    A simple and flavorful Indian cabbage curry cooked
                    with aromatic spices for an easy vegetarian side dish.
                  </p>
                </div>

                <Link to="/cabbage" className="view-recipe-btn">
                  <span>View Recipe</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </article>
            </Col>

            {/* Mexican Rice with Black Beans */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">
                <Image
                  src="/ricebeans.jpg"
                  alt="Mexican Rice with Black Beans"
                  fluid
                  rounded
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Mexican Rice with Black Beans
                  </h3>

                  <p className="recipe-card-description">
                    Flavorful Mexican-style rice combined with hearty
                    black beans and vegetables for a satisfying
                    vegetarian meal.
                  </p>
                </div>

                <Link to="/riceandbeans" className="view-recipe-btn">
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

export default Potato;