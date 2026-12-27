
import React from "react";
import { Link } from "react-router-dom";
import { articles } from "./ArticleData";
import { Card, Container, Row, Col } from "react-bootstrap";

const Articles = () => {
    return (
        <Container className="articles-page mt-4 mb-5">
            <h1 className="articles-heading mb-4">
                Explore Our Vegetarian Articles
            </h1>

            <p className="articles-intro mb-4">
                Discover helpful tips, vegetarian cooking ideas, kitchen
                inspiration, and traditions that make everyday cooking more
                enjoyable.
            </p>

            <Row className="g-4">
                {articles.map((article) => (
                    <Col md={6} lg={4} key={article.id}>
                        <Card className="article-card h-100">
                            <Card.Body className="d-flex flex-column">
                                <Card.Title className="article-card-title">
                                    <Link
                                        to={article.url}
                                        className="article-card-title-link"
                                    >
                                        {article.title}
                                    </Link>
                                </Card.Title>

                                <Card.Text className="article-card-description">
                                    {article.description}
                                </Card.Text>

                                <div className="mt-auto">
                                    <Link
                                        to={article.url}
                                        className="article-read-more"
                                    >
                                        Read More
                                    </Link>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default Articles;
