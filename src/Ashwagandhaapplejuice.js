import React, { Component } from "react";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { faUtensils, faCarrot, faArrowRight } from "@fortawesome/free-solid-svg-icons";

class AshwagandhaAppleJuice extends Component {
  render() {
    return (
      <div className="recipe-page">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Ashwagandha Apple Juice Recipe with Chaat Masala & Cinnamon | Fearless Vegetarian</title>

          <link
            rel="canonical"
            href="https://fearlessvegetarian.netlify.app/ashwagandhaapplejuice"
          />

          <meta
            name="description"
            content="Refreshing Ashwagandha Apple Chaat Masala Juice made with fresh apples, ashwagandha powder, and chaat masala. A delicious wellness drink packed with antioxidants and flavor."
          />

          <meta
            name="keywords"
            content="ashwagandha juice, apple juice recipe, chaat masala juice, healthy apple drink, immunity booster drink, ashwagandha benefits, apple wellness drink, homemade juice recipe, Fearless Vegetarian, vegan drink"
          />

          <meta
            property="og:title"
            content="Ashwagandha Apple Chaat Masala Juice"
          />

          <meta
            property="og:description"
            content="A refreshing blend of apples, ashwagandha, and chaat masala. Perfect for a healthy start to your day."
          />

          <meta
            property="og:image"
            content="https://fearlessvegetarian.netlify.app/ashwagandhaapplejuice.jpg"
          />

          <meta
            property="og:url"
            content="https://fearlessvegetarian.netlify.app/ashwagandhaapplejuice"
          />

          <meta property="og:type" content="article" />
          <meta name="robots" content="index, follow" />
        </Helmet>

        <h1>
          Ashwagandha Apple Juice with Chaat Masala & Cinnamon
        </h1>

        <p>
          This Ashwagandha Apple Chaat Masala Juice combines the natural
          sweetness of apples with the earthy goodness of ashwagandha and the
          tangy kick of chaat masala. It's a refreshing drink that can be
          enjoyed as a morning wellness beverage or an afternoon pick-me-up.
        </p>
        <h2>Health Benefits</h2>
        <p>
          This refreshing Apple Ashwagandha Juice combines the natural sweetness of apples,
          warming cinnamon, tangy chaat masala, and the traditional Ayurvedic herb ashwagandha.
          Apples provide fiber and antioxidants, cinnamon may support healthy blood sugar levels,
          and ashwagandha is commonly used to help manage stress and support overall wellness.
        </p>
        <h2>Tips for Best Results</h2>

        <ul className="serving-suggestions">
          <li>
            <FontAwesomeIcon icon={faArrowRight} />
            Use sweet apples such as Honeycrisp, Fuji, or Gala.
          </li>
          <li>
            <FontAwesomeIcon icon={faArrowRight} />
            Start with 1/2 teaspoon Ashwagandha if you are new to the herb.
          </li>
          <li>
            <FontAwesomeIcon icon={faArrowRight} />
            Serve immediately to preserve freshness and nutrients.
          </li>
          <li>
            <FontAwesomeIcon icon={faArrowRight}  />
            Add extra cinnamon for a warmer flavor profile.
          </li>
          <li>
            <FontAwesomeIcon icon={faArrowRight} />
            Blend with a few spinach leaves for additional nutrients.
          </li>
        </ul>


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
            <strong className="recipe-time-value">10 min</strong>
            <span className="recipe-time-label">Preparation Time</span>
          </div>

        </div>

        <div className="ingredients"><h3>Ingredients</h3>

          <ul className="ingredient-list">
            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              2 fresh apples, chopped</li>
            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1 teaspoon Ashwagandha powder</li>
            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1/2 teaspoon Chaat Masala</li>
            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1 tablespoon lemon juice</li>
            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1 cup cold water</li>
            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1/2 teaspoon Cinnamon powder</li>
            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              4-5 ice cubes (optional)</li>
            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              1 teaspoon honey or maple syrup (optional)</li>
            <li>
              <FontAwesomeIcon icon={faCarrot} className="ingredient-icon" />
              Fresh mint leaves for garnish</li>
          </ul>
        </div>
        <div className="ingredients"><h3>Instruction</h3>

          <ol>
            <li>
              Wash and chop the apples. Remove the seeds but keep the peel for
              extra nutrients.
            </li>

            <li>
              Add apples, water, cinnamon powder, lemon juice, and Ashwagandha powder to a blender.
            </li>

            <li>
              Blend until smooth and creamy. Add additional water if a thinner
              consistency is desired.
            </li>

            <li>
              Strain the juice if you prefer a smoother texture. Otherwise, enjoy
              it with the fiber intact.
            </li>

            <li>
              Stir in the chaat masala and mix well.
            </li>

            <li>
              Add ice cubes and sweetener if desired.
            </li>

            <li>
              Garnish with fresh mint leaves and serve immediately.
            </li>
          </ol>
        </div>

        <h2>Why You'll Love This Drink</h2>

        <ul className="custom-list">
          <li>
            <FontAwesomeIcon icon={faUtensils} className="bullet-icon" />
            Apples are rich in antioxidants and dietary fiber.</li>
          <li>
            <FontAwesomeIcon icon={faUtensils} className="bullet-icon" />
            Ashwagandha is traditionally used in Ayurveda to help manage stress
            and support overall wellness.
          </li>
          <li>
            <FontAwesomeIcon icon={faUtensils} className="bullet-icon" />
            Chaat masala adds a tangy flavor and contains digestive spices.
          </li>
          <li>
            <FontAwesomeIcon icon={faUtensils} className="bullet-icon" />
            Refreshing, naturally vegetarian, and easy to prepare.
          </li>
        </ul>

        <h2>Final Product</h2>
        <Image
          src="/ashwagandhaapplejuice.png"
          alt="Ashwagandha Apple Chaat Masala Juice"
          fluid
          thumbnail
          rounded
          loading="lazy"
          className="recipe-image"
        />
        <h2>Serving Suggestions</h2>

        <p>
          Serve chilled as a refreshing breakfast drink or enjoy it alongside
          healthy snacks and light vegetarian meals.
        </p>

        {/* YouTube Preparation Video */}
        <div>
          <h2>Ashwagandha Apple Chaat Masala Juice Preparation Video</h2>

          <div className="ratio ratio-1x1 video-container">
            <iframe
              src="https://www.youtube.com/embed/bGhBb3NvOaw"
              title="How to Make Ashwagandha Apple Chaat Masala Juice - Healthy Indian Recipe"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        {/* Related Healthy Recipes */}
        <div className="related-recipes" style={{ marginTop: "40px" }}>
          <h2>Related Healthy Recipes</h2>

          <p className="related-recipes-intro">
            If you enjoyed this Ashwagandha Apple Chaat Masala Juice, you may also enjoy
            these wholesome vegetarian recipes:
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
                />
                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">Avocado Toast</h3>
                  <p className="recipe-card-description">
                    A simple and nutritious breakfast made with creamy avocado
                    and crispy toast.
                  </p>
                </div>
                <Link to="/avocado" className="view-recipe-btn">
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
                  <h3 className="recipe-card-title">Quinoa Moong Dal Khichdi</h3>
                  <p className="recipe-card-description">
                    A wholesome and comforting combination of quinoa,
                    lentils, and aromatic Indian spices.
                  </p>
                </div>
                <Link to="/quinoamoongdal" className="view-recipe-btn">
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
                />
                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Chukauni – Nepali Yogurt Potato Salad
                  </h3>
                  <p className="recipe-card-description">
                    A refreshing Nepali potato salad prepared with yogurt
                    and flavorful spices.
                  </p>
                </div>
                <Link to="/potatosalad" className="view-recipe-btn">
                  <span>View Recipe</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </article>
            </Col>

            {/* Couscous Black Bean Bowl */}
            <Col xs={12} sm={6} md={4}>
              <article className="recipe-card h-100">
                <Image
                  src="/couscousblackbeanbowl.png"
                  alt="Couscous Black Bean Bowl"
                  fluid
                  rounded
                />
                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">Couscous Black Bean Bowl</h3>
                  <p className="recipe-card-description">
                    A colorful and satisfying bowl combining couscous,
                    black beans, and fresh ingredients.
                  </p>
                </div>
                <Link to="/couscousblackbeanbowl" className="view-recipe-btn">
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
                />
                <div className="recipe-card-content">
                  <h3 className="recipe-card-title">
                    Homemade Instant Pot Yogurt
                  </h3>
                  <p className="recipe-card-description">
                    Creamy, homemade yogurt prepared easily in an Instant Pot.
                  </p>
                </div>
                <Link to="/yogurt" className="view-recipe-btn">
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

export default AshwagandhaAppleJuice;