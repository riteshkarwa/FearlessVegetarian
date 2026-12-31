import React from "react";
import { Helmet } from "react-helmet";

const RecipeSchema = ({
  name,
  description,
  image,
  url,
  prepTime = "PT15M",
  cookTime = "PT30M",
  totalTime = "PT45M",
  recipeYield = "2 servings",
  ingredients = [],
  instructions = [],
  keywords = "",
  recipeCategory = "Main Course",
  recipeCuisine = "Indian",
  video = "",
  videoUploadDate = "",
  nutrition = null,
  datePublished = "",
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Recipe",

    name,
    description,
    image: [image],
    url,

    author: {
      "@type": "Organization",
      name: "Fearless Vegetarian",
    },

    publisher: {
      "@type": "Organization",
      name: "Fearless Vegetarian",
      logo: {
        "@type": "ImageObject",
        url: "https://fearlessvegetarian.netlify.app/logo.png",
      },
    },

    prepTime,
    cookTime,
    totalTime,

    recipeYield,
    recipeCategory,
    recipeCuisine,

    ...(keywords && { keywords }),

    recipeIngredient: ingredients,

    recipeInstructions: instructions.map((step) => ({
      "@type": "HowToStep",
      text: step,
    })),

    ...(video && {
      video: {
        "@type": "VideoObject",
        name,
        description,
        thumbnailUrl: image,
        contentUrl: video,
        embedUrl: video,
        ...(videoUploadDate && {
          uploadDate: videoUploadDate,
        }),
      },
    }),

    ...(nutrition && {
      nutrition: {
        "@type": "NutritionInformation",
        ...nutrition,
      },
    }),

    ...(datePublished && { datePublished }),
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

export default RecipeSchema;