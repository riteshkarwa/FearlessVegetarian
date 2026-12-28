import React, { Component } from "react";
import Image from 'react-bootstrap/Image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-regular-svg-icons';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import RecipeSchema from "./RecipeSchema"
import { faCarrot, faBowlFood, faArrowRight } from "@fortawesome/free-solid-svg-icons";

class Khichdi extends Component {
  render() {
    return (
      <div className="recipe-page">
        <RecipeSchema
          name="Moong Dal Khichdi"
          description="Comforting Indian one-pot meal made with rice, yellow moong dal, vegetables, and spices."
          image="https://fearlessvegetarian.netlify.app/khichdi.jpg"
          url="https://fearlessvegetarian.netlify.app/khichdi/"
          prepTime="PT20M"
          cookTime="PT30M"
          totalTime="PT50M"
          recipeYield="2 Servings"
          ingredients={[
            "1/2 cup moong dal",
            "1/2 cup rice",
            "1 onion",
            "1 tomato",
            "3 potatoes",
            "1/4 cup peas",
            "1 tsp cumin seeds",
            "1 tsp ginger",
            "4 cups water"
          ]}
        />
        <Helmet>
          <meta charSet="utf-8" />
          <title>Moong Dal Khichdi Recipe | Easy One-Pot Indian Comfort Food | Fearless Vegetarian</title>
          <link rel="canonical" href="https://fearlessvegetarian.netlify.app/khichdi/" />
          <meta
            name="description"
            content="Learn how to make comforting Moong Dal Khichdi, a healthy one-pot Indian dish made with rice, yellow lentils, vegetables, and aromatic spices. Perfect for a light lunch or dinner."
          />
          <meta
            name="keywords"
            content="Recipes, cooking, cooking tutorial, Fearless Vegetarian, vegan, Khichdi, South Asian stew, Moong dal, Rice, 
            Long-grain rice, Yellow moong dal, Split mung beans, Tomatoes, Onion, Cumin, Comforting food, Lentils, Family recipe
            One-pot meal, Indian cuisine, Homemade khichdi, recipes, cooking, cooking tutorial, Fearless Vegetarian, vegan"
          />
          <meta property="og:title" content="Khichdi is a comforting and mild South Asian stew" />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://fearlessvegetarian.netlify.app/khichdi/" />
          <meta property="og:image" content="https://fearlessvegetarian.netlify.app/khichdi.jpg" />
          <meta property="og:description" content="Khichdi is a comforting and mild South Asian stew typically made with moong dal lentils and rice" />
        </Helmet>
        <h1>
          Moong Dal Khichdi: Easy One-Pot Indian Comfort Food
        </h1>
        <p>
          Khichdi is one of India's most beloved comfort foods. Made with rice,
          yellow moong dal, vegetables, and simple spices, this nourishing
          one-pot meal is easy to digest, protein-rich, and incredibly satisfying.
        </p>

        <p>
          Whether you're looking for a quick weeknight dinner, a healthy meal
          during recovery, or a cozy bowl of comfort food, this homemade khichdi
          recipe is a perfect choice.
        </p>
        <h2>Why You'll Love This Khichdi</h2>

        <ul className="ingredient-list">
          <li><FontAwesomeIcon icon={faBowlFood} className="highlight-icon icon-aqua" />Easy one-pot recipe</li>
          <li><FontAwesomeIcon icon={faBowlFood} className="highlight-icon icon-aqua" />High in plant-based protein</li>
          <li><FontAwesomeIcon icon={faBowlFood} className="highlight-icon icon-aqua" />Budget-friendly ingredients</li>
          <li><FontAwesomeIcon icon={faBowlFood} className="highlight-icon icon-aqua" />Perfect for meal prep</li>
          <li><FontAwesomeIcon icon={faBowlFood} className="highlight-icon icon-aqua" />Comforting and easy to digest</li>
          <li><FontAwesomeIcon icon={faBowlFood} className="highlight-icon icon-aqua" />Naturally vegetarian and gluten-free</li>
        </ul>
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
            <strong className="recipe-time-value">20 min</strong>
            <span className="recipe-time-label">Prep Time</span>
          </div>

          <div className="recipe-time-item">
            <FontAwesomeIcon icon={faClock} />
            <strong className="recipe-time-value">60 min</strong>
            <span className="recipe-time-label">Cook Time</span>
          </div>

          <div className="recipe-time-item">
            <FontAwesomeIcon icon={faClock} />
            <strong className="recipe-time-value">80 min</strong>
            <span className="recipe-time-label">Total Time</span>
          </div>

        </div>
        <div className="ingredients"><h2>Ingredients</h2>
          <ul className="ingredient-list">
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/2 cup yellow moong dal (split yellow lentils)</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/2 cup rice</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />2 tablespoon olive oil</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 whole tomato, finely chopped</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 medium onion, finely chopped</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 teaspoon cumin seeds</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />3 small potatoes, diced</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/4 cup green peas</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/4 teaspoon turmeric powder</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1/4 teaspoon red chilli powder</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />1 green chili, finely chopped (optional)</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />Salt to taste</li>
            <li><FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />4 cups water</li>
          </ul>
        </div>
        <div className="ingredients"><h2>Instruction</h2>
          <ol>
            <li>
              Rinse the rice and moong dal thoroughly. Soak them together in water
              for 20 minutes, then drain.
            </li>

            <li>
              Heat oil or ghee in an Instant Pot, pressure cooker, or heavy-bottomed pot.
            </li>

            <li>
              Add cumin seeds and allow them to splutter.
            </li>

            <li>
              Add onions and sauté until translucent.
            </li>

            <li>
              Stir in ginger, green chili, and tomatoes. Cook until the tomatoes soften.
            </li>

            <li>
              Add turmeric, red chili powder, and salt. Mix well.
            </li>

            <li>
              Add potatoes and peas. Stir for 1–2 minutes.
            </li>

            <li>
              Add the drained rice and moong dal. Mix well.
            </li>

            <li>
              Pour in 4 cups water and stir.
            </li>

            <li>
              Pressure cook for 6 minutes in the Instant Pot and allow natural pressure release.
            </li>

            <li>
              Open the lid and gently mix. Add more hot water if you prefer a thinner consistency.
            </li>

            <li>
              Serve hot with yogurt, pickle, papad, or a side of vegetables.
            </li>
          </ol>
        </div>
        <h2>Final Product</h2>
        <Image
          src="/khichdi.jpg"
          alt="Homemade Moong Dal Khichdi served in a bowl with rice, lentils, vegetables, and Indian spices"
          fluid
          rounded
          thumbnail
          loading="lazy"
          className="recipe-image mx-auto d-block"
        />

        {/* Preparation Video */}
        <section>
          <h2>Homemade Moong Dal Khichdi Preparation Video</h2>
          <div className="ratio ratio-1x1 video-container">
            <iframe
              src="https://www.youtube.com/embed/8aVHBNQ8NBs"
              title="Homemade Moong Dal Khichdi Preparation Video"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        {/* Related Vegetarian Recipes */}
        <section className="you-may-also-like">
          <h2>Related Vegetarian Recipes</h2>

          <p className="related-recipes-intro">
            Explore more delicious Indian vegetarian recipes,
            including comforting curries and wholesome one-pot meals.
          </p>

          <Row className="g-4">

            {/* Quinoa Moong Dal Khichdi */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">
                <Image
                  src="/quinoamoongdal.jpg"
                  alt="Quinoa Moong Dal Khichdi"
                  fluid
                  rounded
                  thumbnail
                  loading="lazy"
                />
                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Quinoa Moong Dal Khichdi
                  </h3>
                  <p className="recipe-card-description">
                    A wholesome one-pot meal made with quinoa,
                    protein-rich moong dal, and aromatic spices.
                  </p>
                </div>
                <Link to="/quinoamoongdal" className="view-recipe-btn">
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
                  alt="Dal Makhani"
                  fluid
                  rounded
                  thumbnail
                  loading="lazy"
                />
                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Dal Makhani
                  </h3>
                  <p className="recipe-card-description">
                    A rich and creamy North Indian lentil curry
                    prepared with black lentils, kidney beans,
                    and aromatic spices.
                  </p>
                </div>
                <Link to="/dalmakhani" className="view-recipe-btn">
                  <span>View Recipe</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </article>
            </Col>

            {/* Rajma Masala */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">
                <Image
                  src="/rajmah.jpg"
                  alt="Rajma Masala"
                  fluid
                  rounded
                  thumbnail
                  loading="lazy"
                />
                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Rajma Masala
                  </h3>
                  <p className="recipe-card-description">
                    A comforting Indian kidney bean curry
                    cooked in a flavorful onion and tomato gravy.
                  </p>
                </div>
                <Link to="/rajmah" className="view-recipe-btn">
                  <span>View Recipe</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </article>
            </Col>

            {/* Black Eyed Peas Curry */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">
                <Image
                  src="/blackeyedbeans.jpg"
                  alt="Black Eyed Peas Curry"
                  fluid
                  rounded
                  thumbnail
                  loading="lazy"
                />
                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Black Eyed Peas Curry
                  </h3>
                  <p className="recipe-card-description">
                    A hearty vegetarian curry made with black-eyed
                    peas, tomatoes, and traditional Indian spices.
                  </p>
                </div>
                <Link to="/blackeyedbeans" className="view-recipe-btn">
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
                  thumbnail
                  loading="lazy"
                />
                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Aloo Gobi
                  </h3>
                  <p className="recipe-card-description">
                    A classic Indian dry curry made with potatoes,
                    cauliflower, and aromatic spices.
                  </p>
                </div>
                <Link to="/aloogobi" className="view-recipe-btn">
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

export default Khichdi