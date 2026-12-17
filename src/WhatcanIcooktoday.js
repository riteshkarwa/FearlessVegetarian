
import React, { Component } from "react";
import { Link } from "react-router-dom";
import { Row, Col, Image } from "react-bootstrap";
import recipes from "./data/recipeIngredients";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Helmet } from "react-helmet";
import "./components/WhatCanICook.css";

class WhatCanICook extends Component {

    constructor(props) {
        super(props);

        this.state = {
            selectedIngredients: [],
            customIngredients: "",
            exactMatchOnly: false
        };
    }

    getAllIngredients = () => {
        return [
            ...new Set(
                recipes.flatMap(recipe => recipe.ingredients)
            )
        ].sort();
    };

    toggleIngredient = (ingredient) => {
        this.setState(prevState => ({
            selectedIngredients:
                prevState.selectedIngredients.includes(ingredient)
                    ? prevState.selectedIngredients.filter(
                        item => item !== ingredient
                    )
                    : [...prevState.selectedIngredients, ingredient]
        }));
    };

    addCustomIngredients = (event) => {
        event.preventDefault();

        const newIngredients = this.state.customIngredients
            .split(",")
            .map(item => item.trim().toLowerCase())
            .filter(Boolean);

        this.setState(prevState => ({
            selectedIngredients: [
                ...new Set([
                    ...prevState.selectedIngredients,
                    ...newIngredients
                ])
            ],
            customIngredients: ""
        }));
    };

    clearIngredients = () => {
        this.setState({
            selectedIngredients: [],
            customIngredients: "",
            exactMatchOnly: false
        });
    };

    getRecommendations = () => {
        const selected = this.state.selectedIngredients.map(
            item => item.toLowerCase()
        );

        if (selected.length === 0) {
            return [];
        }

        return recipes
            .map(recipe => {

                const matchedIngredients = recipe.ingredients.filter(
                    ingredient => selected.includes(
                        ingredient.toLowerCase()
                    )
                );

                const missingIngredients = recipe.ingredients.filter(
                    ingredient => !selected.includes(
                        ingredient.toLowerCase()
                    )
                );

                const matchPercentage = Math.round(
                    (matchedIngredients.length /
                        recipe.ingredients.length) * 100
                );

                return {
                    ...recipe,
                    matchedIngredients,
                    missingIngredients,
                    matchPercentage
                };
            })
            .filter(recipe => {
                if (recipe.matchedIngredients.length === 0) {
                    return false;
                }

                if (this.state.exactMatchOnly) {
                    return recipe.missingIngredients.length === 0;
                }

                return true;
            })
            .sort((a, b) =>
                b.matchPercentage - a.matchPercentage
            );
    };

    render() {

        const allIngredients = this.getAllIngredients();
        const recommendations = this.getRecommendations();

        return (
            <div className="what-can-i-cook-page">

                <Helmet>
                    <title>
                        What Can I Cook? | Vegetarian Recipe Finder
                    </title>

                    <meta
                        name="description"
                        content="Enter ingredients you have at home and discover delicious vegetarian recipes from Fearless Vegetarian."
                    />

                    <link
                        rel="canonical"
                        href="https://fearlessvegetarian.netlify.app/what-can-i-cook/"
                    />
                </Helmet>

                {/* Page Introduction */}
                <div className="recipe-finder-header">

                    <h1>
                        What Can I Cook With What I Have?
                    </h1>

                    <p>
                        Not sure what to make today? Select the ingredients
                        available in your kitchen and discover delicious
                        vegetarian recipes from Fearless Vegetarian.
                    </p>

                </div>

                {/* Ingredient Selection */}
                <section className="ingredient-selector">

                    <h2>
                        What Ingredients Do You Have?
                    </h2>

                    <p>
                        Select the ingredients you already have at home.
                    </p>

                    <div className="ingredient-grid">

                        {allIngredients.map(ingredient => (

                            <label
                                key={ingredient}
                                className="ingredient-option"
                            >

                                <input
                                    type="checkbox"
                                    checked={this.state.selectedIngredients.includes(
                                        ingredient
                                    )}
                                    onChange={() =>
                                        this.toggleIngredient(ingredient)
                                    }
                                />

                                <span>
                                    {ingredient}
                                </span>

                            </label>

                        ))}

                    </div>

                    {/* Custom Ingredients */}
                    <form
                        className="custom-ingredient-form"
                        onSubmit={this.addCustomIngredients}
                    >

                        <label>
                            Don't see your ingredient?
                        </label>

                        <input
                            type="text"
                            value={this.state.customIngredients}
                            onChange={(event) =>
                                this.setState({
                                    customIngredients: event.target.value
                                })
                            }
                            placeholder="Enter ingredients separated by commas"
                        />

                        <button type="submit">
                            Add Ingredients
                        </button>

                    </form>

                    {/* Selected Ingredients */}
                    <div className="selected-ingredients">

                        <h3>
                            Your Ingredients ({this.state.selectedIngredients.length})
                        </h3>

                        {this.state.selectedIngredients.length > 0 ? (

                            <div className="selected-ingredient-list">

                                {this.state.selectedIngredients.map(ingredient => (

                                    <button
                                        type="button"
                                        key={ingredient}
                                        onClick={() =>
                                            this.toggleIngredient(ingredient)
                                        }
                                        className="selected-ingredient-tag"
                                        aria-label={`Remove ${ingredient}`}
                                    >
                                        {ingredient} ×
                                    </button>

                                ))}

                            </div>

                        ) : (

                            <p>
                                Your selected ingredients will appear here.
                            </p>

                        )}

                    </div>

                    {/* Matching Preference */}
                    <div className="matching-preference">

                        <label>
                            <input
                                type="checkbox"
                                checked={this.state.exactMatchOnly}
                                onChange={(event) =>
                                    this.setState({
                                        exactMatchOnly: event.target.checked
                                    })
                                }
                            />

                            Only show recipes I can make with my selected ingredients
                        </label>

                    </div>

                    <div className="finder-actions">

                        <button
                            type="button"
                            className="find-recipes-btn"
                            onClick={() => {
                                document.getElementById(
                                    "recipe-results"
                                )?.scrollIntoView({
                                    behavior: "smooth"
                                });
                            }}
                        >
                            Find My Recipes
                            <FontAwesomeIcon icon={faArrowRight} />
                        </button>

                        <button
                            type="button"
                            className="clear-ingredients-btn"
                            onClick={this.clearIngredients}
                        >
                            Clear All
                        </button>

                    </div>

                </section>

                {/* Recipe Recommendations */}
                <section
                    className="recipe-recommendations"
                    id="recipe-results"
                >

                    <h2>
                        Recipes You Can Make
                    </h2>

                    {this.state.selectedIngredients.length === 0 ? (

                        <p className="no-recipes-message">
                            Select some ingredients above to discover
                            recipes you can make.
                        </p>

                    ) : recommendations.length === 0 ? (

                        <p className="no-recipes-message">
                            No exact recipe matches found. Try adding
                            more ingredients or unchecking the exact
                            match option.
                        </p>

                    ) : (

                        <Row className="g-4">

                            {recommendations.map(recipe => (

                                <Col
                                    xs={12}
                                    sm={6}
                                    md={4}
                                    key={recipe.path}
                                >

                                    <article className="recipe-card h-100">

                                        <Image
                                            src={recipe.image}
                                            alt={recipe.title}
                                            fluid
                                            rounded
                                        />

                                        <div className="recipe-card-content">

                                            <h3 className="recipe-card-title">
                                                {recipe.title}
                                            </h3>

                                            <p className="recipe-card-description">
                                                <strong>
                                                    Ingredient match: {recipe.matchPercentage}%
                                                </strong>
                                            </p>

                                            <p className="recipe-card-description">
                                                <strong>You have:</strong>{" "}
                                                {recipe.matchedIngredients.join(", ")}
                                            </p>

                                            {recipe.missingIngredients.length > 0 ? (

                                                <p className="recipe-card-description">
                                                    <strong>Still need:</strong>{" "}
                                                    {recipe.missingIngredients.join(", ")}
                                                </p>

                                            ) : (

                                                <p className="recipe-card-description">
                                                    You have all the listed
                                                    main ingredients!
                                                </p>

                                            )}

                                            <p className="recipe-card-description">
                                                <strong>Cooking time:</strong>{" "}
                                                {recipe.time}
                                            </p>

                                        </div>

                                        <Link
                                            to={recipe.path}
                                            className="view-recipe-btn"
                                        >
                                            <span>View Recipe</span>
                                            <FontAwesomeIcon
                                                icon={faArrowRight}
                                            />
                                        </Link>

                                    </article>

                                </Col>

                            ))}

                        </Row>

                    )}

                </section>

            </div>
        );
    }
}

export default WhatCanICook;
