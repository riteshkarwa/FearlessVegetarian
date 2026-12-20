import React, { Component } from "react";
import Image from 'react-bootstrap/Image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-regular-svg-icons';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { faArrowRight, faCookieBite } from "@fortawesome/free-solid-svg-icons";
import RecipeSchema from "./RecipeSchema";

class Kesarpeda extends Component {
  render() {
    return (
      <div className="recipe-page">
        <RecipeSchema
          name="Kesar Peda (Saffron Milk Fudge)"
          description="Easy homemade Kesar Peda made with milk powder, condensed milk, saffron, cardamom, and ghee. A quick Indian festival sweet."
          image="https://fearlessvegetarian.netlify.app/kesarpeda.jpg"
          url="https://fearlessvegetarian.netlify.app/kesarpeda"
          prepTime="PT10M"
          cookTime="PT15M"
          totalTime="PT25M"
          recipeYield="12 Pedas"
          ingredients={[
            "1 cup milk powder",
            "1/2 cup sweetened condensed milk",
            "2 tbsp warm milk",
            "8-10 saffron strands",
            "2 tbsp ghee",
            "1/2 tsp cardamom powder",
            "Pistachios for garnish",
            "Almonds for garnish"
          ]}
        />
        <Helmet>
          <meta charSet="utf-8" />
          <title>Kesar Peda Recipe - Easy Saffron Milk Fudge with Milk Powder and Condensed Milk</title>
          <link rel="canonical" href="https://fearlessvegetarian.netlify.app/kesarpeda" />
          <meta
            name="description"
            content="Learn how to make rich and flavorful Kesar Peda at home with saffron, milk powder, and condensed milk. A quick 15-minute Indian sweet recipe that’s soft, aromatic, and perfect for festivals or celebrations."
          />
          <meta
            name="keywords"
            content="kesar peda recipe, kesar peda with milk powder, instant kesar peda, saffron milk fudge, Indian sweets recipe, peda with condensed milk, easy Indian desserts, quick Diwali sweets, festival sweets recipe, 
            saffron peda recipe, homemade peda recipe, kesar peda mithai, saffron milk powder fudge, recipes, cooking, cooking tutorial, Fearless Vegetarian, Vegan"
          />
          <meta property="og:title" content="Kesar Peda Recipe - Easy Saffron Milk Fudge with Milk Powder and Condensed Milk" />
          <meta property="og:type" content="article" />
          <meta name="robots" content="index, follow, max-image-preview:large" />
          <meta property="og:url" content="https://fearlessvegetarian.netlify.app/kesarpeda" />
          <meta property="og:image" content="https://fearlessvegetarian.netlify.app/kesarpeda.jpg" />
          <meta property="og:description" content="Learn how to make rich and flavorful Kesar Peda at home with saffron, milk powder, and condensed milk. A quick 15-minute Indian sweet recipe that’s soft, aromatic, and perfect for festivals or celebrations." />
        </Helmet>
        <h1>
          Kesar Peda Recipe (Saffron Milk Fudge) – Easy Indian Sweet Made with Milk Powder and Condensed Milk
        </h1>
        <h2>What is Kesar Peda?</h2>

        <p>
          Kesar Peda is a traditional Indian sweet made with milk solids,
          saffron, cardamom, and ghee. Popular during Diwali, Holi,
          Raksha Bandhan, Janmashtami, and other festive occasions,
          these soft and aromatic saffron pedas are loved throughout India.
        </p>

        <h2>Serving Suggestions</h2>

        <p>
          Serve Kesar Peda as a festive dessert after meals or alongside
          masala chai. These saffron-flavored milk sweets also make an
          excellent homemade gift during celebrations and holidays.
        </p>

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
            <strong className="recipe-time-value">45 min</strong>
            <span className="recipe-time-label">Cook Time</span>
          </div>

        </div>

        {/* Ingredients */}
        <div className="ingredients">
          <h2>Ingredients</h2>
          <ul className="ingredient-list">
            <li>
              <FontAwesomeIcon icon={faCookieBite} />
              1 cup milk powder</li>
            <li>
              <FontAwesomeIcon icon={faCookieBite} />
              1/2 cup sweetened condensed milk </li>
            <li>
              <FontAwesomeIcon icon={faCookieBite} />
              2 tbsp milk (warm) </li>
            <li>
              <FontAwesomeIcon icon={faCookieBite} />
              8–10 strands of saffron (kesar)</li>
            <li>
              <FontAwesomeIcon icon={faCookieBite} />
              2 tbsp ghee (clarified butter)</li>
            <li>
              <FontAwesomeIcon icon={faCookieBite} />
              1/2 teaspoon cardamom powder</li>
            <li>
              <FontAwesomeIcon icon={faCookieBite} />
              Chopped pistachios/almonds (for garnish)</li>
          </ul>
        </div>

        {/* Instructions */}
        <div className="ingredients">
          <h2>Instructions</h2>

          <ol>
            <li>Infuse saffron:</li>
            <ul>
              <li>Soak saffron strands in 2 tbsp warm milk. Set aside</li>
            </ul>
            <li>Cook base mixture:</li>
            <ul>
              <li>Heat a non-stick pan on low flame, add ghee.</li>
              <li>Add condensed milk and milk powder. Stir continuously to avoid lumps.</li>
            </ul>
            <li>Flavoring:</li>
            <ul>
              <li>Add saffron milk and cardamom powder. Mix well.</li>
              <li>Keep stirring until mixture thickens and starts leaving the sides of the pan (about 6–8 minutes).</li>
            </ul>
            <li>Cool & shape:</li>
            <ul>
              <li>Transfer mixture to a greased plate and let it cool slightly (warm but manageable).</li>
              <li>Grease your palms with ghee, take small portions, and shape into round pedas.</li>
            </ul>
            <li>Garnish:</li>
            <ul>
              <li>Press gently in the center and decorate with chopped pistachios, almonds, or a saffron strand.</li>
            </ul>
          </ol>
        </div>

        {/* Final Product */}
        <h2>Final Product</h2>
        <Image
          src="/kesarpeda.jpg"
          alt="Kesar Peda Recipe - Easy Saffron Milk Fudge with Milk Powder and Condensed Milk"
          fluid
          thumbnail
          rounded
          loading="lazy"
          className="recipe-image mx-auto d-block"
        />

        {/* YouTube Preparation Video */}
        <div>
          <h2>Kesar Peda Preparation Video</h2>

          <div className="ratio ratio-1x1 video-container">
            <iframe
              src="https://www.youtube.com/embed/USLhOjZ4ZX4"
              title="How to Make Kesar Peda (Saffron Milk Fudge) - Easy Indian Sweet Recipe"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Related Vegetarian Recipes */}
        <section className="related-recipes">
          <h2>Related Vegetarian Recipes</h2>

          <p className="related-recipes-intro">
            If you enjoyed this Kesar Peda recipe, you may also like these
            delicious vegetarian recipes:
          </p>

          <Row className="g-4">

            {/* Rajgira Halwa */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">
                <Image
                  src="/rajgirahalwa.jpg"
                  alt="Rajgira Halwa"
                  fluid
                  rounded
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Rajgira Halwa
                  </h3>

                  <p className="recipe-card-description">
                    A delicious traditional Indian sweet made with
                    nutritious amaranth flour, ghee, and sugar.
                  </p>
                </div>

                <Link to="/rajgirahalwa" className="view-recipe-btn">
                  <span>View Recipe</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </article>
            </Col>

            {/* Bombay Vegetable Sandwich */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">
                <Image
                  src="/sandwich.jpg"
                  alt="Bombay Vegetable Sandwich"
                  fluid
                  rounded
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Bombay Vegetable Sandwich
                  </h3>

                  <p className="recipe-card-description">
                    A popular Mumbai-style sandwich layered with
                    fresh vegetables, chutney, and flavorful spices.
                  </p>
                </div>

                <Link to="/sandwich" className="view-recipe-btn">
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
                  alt="Saag Paneer"
                  fluid
                  rounded
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Saag Paneer
                  </h3>

                  <p className="recipe-card-description">
                    Soft paneer cooked in a flavorful and creamy
                    spinach gravy with aromatic Indian spices.
                  </p>
                </div>

                <Link to="/saagpaneer" className="view-recipe-btn">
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

            {/* Masoor Dal */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">
                <Image
                  src="/lentil.jpg"
                  alt="Masoor Dal Indian Red Lentil Curry"
                  fluid
                  rounded
                />

                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Masoor Dal (Lentil Soup)
                  </h3>

                  <p className="recipe-card-description">
                    A comforting Indian red lentil curry cooked
                    with tomatoes, onions, garlic, and aromatic spices.
                  </p>
                </div>

                <Link to="/lentil" className="view-recipe-btn">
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

export default Kesarpeda;