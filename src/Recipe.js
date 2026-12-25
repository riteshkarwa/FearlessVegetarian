
import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faSearch } from "@fortawesome/free-solid-svg-icons";
import { Food } from "./Food";
import { Helmet } from "react-helmet";

export default function Search() {
    const [query, setQuery] = useState("");

    const filteredRecipes = Food.filter((f) =>
        f.card_title.toLowerCase().includes(query.trim().toLowerCase())
    );

    return (
        <Container fluid className="recipe-search-page">

            <Helmet>
                <meta charSet="utf-8" />
                <title>Find Vegetarian Recipes | Fearless Vegetarian</title>

                <link
                    rel="canonical"
                    href="https://fearlessvegetarian.netlify.app/recipe/"
                />

                <meta
                    name="description"
                    content="Explore delicious vegetarian recipes at Fearless Vegetarian. Search easy Indian recipes, healthy meals, breakfast ideas, curries, snacks, and more."
                />

                <meta
                    name="keywords"
                    content="vegetarian recipes, Indian vegetarian recipes, easy vegetarian meals, healthy recipes, vegetarian cooking, recipe search"
                />

                <meta
                    property="og:title"
                    content="Find Vegetarian Recipes | Fearless Vegetarian"
                />

                <meta property="og:type" content="website" />

                <meta
                    property="og:url"
                    content="https://fearlessvegetarian.netlify.app/recipe/"
                />

                <meta
                    property="og:image"
                    content="https://fearlessvegetarian.netlify.app/spices.jpg"
                />

                <meta
                    property="og:description"
                    content="Discover delicious and easy vegetarian recipes for every occasion. Find your next favorite meal at Fearless Vegetarian."
                />
            </Helmet>

            {/* Page Heading */}
            <section className="recipe-search-header">
                <h1>Explore Our Vegetarian Recipes</h1>

                <p>
                    Discover delicious vegetarian recipes for every occasion.
                    From comforting Indian curries to healthy breakfasts,
                    snacks, and flavorful meals, find something wonderful to cook!
                </p>
            </section>

            {/* Search Box */}
            <div className="recipe-search-box">
                <FontAwesomeIcon
                    icon={faSearch}
                    className="recipe-search-icon"
                />

                <input
                    id="recipe-search"
                    type="text"
                    placeholder="Search by recipe title..."
                    className="recipe-search-input"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search vegetarian recipes by title"
                />
            </div>

            {/* Recipe Results */}
            <section className="recipe-search-results">

                <h2>
                    {query.trim()
                        ? `Search Results (${filteredRecipes.length})`
                        : "Discover Delicious Recipes"}
                </h2>

                {filteredRecipes.length > 0 ? (

                    <Row className="g-4">

                        {filteredRecipes.map((fd) => (

                            <Col
                                xs={12}
                                sm={6}
                                md={4}
                                lg={4}
                                key={fd.card_href}
                            >

                                <article className="recipe-card h-100">

                                    <img
                                        src={fd.card_img}
                                        alt={fd.card_title}
                                        className="recipe-search-image"
                                        loading="lazy"
                                    />

                                    <div className="recipe-card-content">

                                        <h3 className="recipe-card-title">
                                            {fd.card_title}
                                        </h3>

                                        <p className="recipe-card-description">
                                            {fd.card_text}
                                        </p>

                                    </div>

                                    <Link
                                        to={fd.card_href}
                                        className="view-recipe-btn"
                                    >
                                        <span>
                                            {fd.button_title || "View Recipe"}
                                        </span>

                                        <FontAwesomeIcon icon={faArrowRight} />
                                    </Link>

                                </article>

                            </Col>

                        ))}

                    </Row>

                ) : (

                    <div className="no-recipes-found">
                        <h3>No Recipes Found</h3>

                        <p>
                            Sorry, we couldn't find a recipe matching
                            "{query}". Try searching with another recipe name.
                        </p>

                        <button
                            className="clear-search-btn"
                            onClick={() => setQuery("")}
                        >
                            Show All Recipes
                        </button>
                    </div>

                )}

            </section>

        </Container>
    );
}
