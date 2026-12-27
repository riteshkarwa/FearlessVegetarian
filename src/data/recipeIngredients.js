const recipes = [
    {
        id: 1,
        name: "Easy Avocado Toast",
        image: "/avocado.jpg",
        path: "/avocado/",
        ingredients: ["avocado", "bread", "everything bagel seasoning", "balsamic reduction", "tomatoes", "onion"]
    },
    {
        id: 2,
        name: "Bombay Vegetable Sandwich (Mumbai Street Style)",
        image: "/sandwich.jpg",
        path: "/sandwich/",
        ingredients: ["bread", "butter", "mint chutney", "potato", "cucumber", "tomatoes", "chat masala", "salt", "onion", "beetroot", "muenster cheese"]
    },
    {
        id: 3,
        name: "Peanut Butter Toast with Apple & Cinnamon",
        image: "/peanutsd.jpg",
        path: "/peanutsd/",
        ingredients: ["bread", "peanut butter", "apple", "cinnamon"]
    },
    {
        id: 4,
        name: "Potato Curry with Roasted Red Pepper Sauce",
        image: "/potatocapsicum.jpg",
        path: "/potatocapsicum/",
        ingredients: ["potatoes", "roasted red bell pepper", "tomatoes", "onion", "oil", "indian spices"]
    },
    {
        id: 5,
        name: "Beetroot Coconut Curry",
        image: "/beetroot.jpg",
        path: "/beetroot/",
        ingredients: ["beetroot", "jalapeno", "turmeric", "cinnamon", "coriander powder", "mustard seeds", "coconut milk", "urad dal", "salt", "curry leaves", "oil"]
    },
    {
        id: 6,
        name: "Indian Spiced Potatoes with Vegan Sausage",
        image: "/anytimepotato.jpg",
        path: "/potato/",
        ingredients: ["potatoes", "onion", "ginger powder", "onion powder", "coriander powder", "turmeric", "red chili powder", "curry powder", "cumin powder", "olive oil", "salt", "vegan sausage"]
    },
    {
        id: 7,
        name: "Chipotle-Inspired Vegetarian Bowl",
        image: "/chipotle_1.jpg",
        path: "/chipotle/",
        ingredients: ["white rice", "beans", "roasted vegetables", "guacamole", "fresh toppings"]
    },
    {
        id: 8,
        name: "Black-Eyed Peas Curry (Lobia Masala)",
        image: "/blackeyedbeans.jpg",
        path: "/blackeyedbeans/",
        ingredients: ["black-eyed peas", "potatoes", "onion", "ginger", "curry leaves", "tomatoes", "coriander powder", "turmeric", "red chili powder", "garam masala", "kitchen king masala", "salt"]
    },
    {
        id: 9,
        name: "Baked Macaroni and Cheese",
        image: "/mac.jpg",
        path: "/maccheese/",
        ingredients: ["macaroni", "butter", "half-and-half", "milk", "cheese", "buttery crackers", "paprika", "salt", "black pepper"]
    },
    {
        id: 10,
        name: "Masoor Dal (Red Lentil Soup)",
        image: "/lentil.jpg",
        path: "/lentil/",
        ingredients: ["masoor dal", "toor dal", "chana dal", "ginger powder", "onion powder", "coriander powder", "turmeric", "red chili powder", "curry powder", "cumin powder", "garam masala", "fenugreek leaves", "onion", "tomatoes", "salt"]
    },
    {
        id: 11,
        name: "Pearl Couscous Salad with Tofu & Feta",
        image: "/couscous.jpg",
        path: "/couscous/",
        ingredients: ["pearl couscous", "cherry tomatoes", "feta cheese", "kalamata olives", "onion", "tofu", "olive oil", "onion powder", "garlic powder", "paprika"]
    },
    {
        id: 12,
        name: "Authentic Dal Makhani – Slow Cooked Punjabi Style",
        image: "/dalmakhani.jpg",
        path: "/dalmakhani/",
        ingredients: ["urad dal", "kidney beans", "ginger", "garlic", "tomatoes", "onion", "cloves", "bay leaves", "green cardamom", "black cardamom", "cumin seeds", "chili powder", "garam masala", "coriander powder", "kitchen king masala", "kasuri methi", "olive oil", "salt", "butter"]
    },
    {
        id: 13,
        name: "Vegetable Stir Fry in Teriyaki Sauce",
        image: "/stirfry.jpg",
        path: "/stirfry/",
        ingredients: ["mixed vegetables", "teriyaki sauce", "tofu", "tempeh"]
    },
    {
        id: 14,
        name: "Aloo Egg Bhurji – Spiced Potato & Egg Scramble",
        image: "/potatobhurji.jpg",
        path: "/potatobhurji/",
        ingredients: ["potatoes", "onion", "ginger powder", "onion powder", "coriander powder", "turmeric", "red chili powder", "curry powder", "cumin powder", "olive oil", "salt", "eggs"]
    },
    {
        id: 15,
        name: "Mustard Veggie Sandwich with Broccoli Sprouts",
        image: "/mustardsandwich.jpg",
        path: "/mustardsandwich/",
        ingredients: ["bread", "cheese", "mustard", "vegetables", "broccoli sprouts"]
    },
    {
        id: 16,
        name: "Saag Paneer – Creamy Spinach & Cottage Cheese Curry",
        image: "/saagpaneer.jpg",
        path: "/saagpaneer/",
        ingredients: ["paneer", "olive oil", "ginger", "garlic", "cilantro", "baby spinach", "mint leaves", "tomatoes", "onion", "cloves", "ginger powder", "onion powder", "coriander powder", "chili powder", "turmeric", "curry powder", "garam masala", "amchoor", "kitchen king masala", "salt"]
    },
    {
        id: 17,
        name: "South Indian Upma – Savory Semolina Breakfast",
        image: "/upma.jpg",
        path: "/upma/",
        ingredients: ["olive oil", "mustard seeds", "cumin seeds", "curry leaves", "cashews", "urad dal", "onion", "green chilies", "rava", "semolina", "ginger", "water", "salt", "cilantro"]
    },
    {
        id: 18,
        name: "Mumbai Pav Bhaji – Spiced Vegetable Curry",
        image: "/pavbhaji.jpg",
        path: "/pavbhaji/",
        ingredients: ["mixed vegetables", "potatoes", "tomatoes", "onion", "bell pepper", "peas", "pav bhaji masala", "butter", "pav buns"]
    },
    {
        id: 19,
        name: "Aloo Gobi – Indian Potato & Cauliflower Curry",
        image: "/aloogobi.jpg",
        path: "/aloogobi/",
        ingredients: ["potatoes", "cauliflower", "tomatoes", "onion", "ginger", "garlic", "oil", "indian spices"]
    },
    {
        id: 20,
        name: "Aloo Paratha – Stuffed Indian Flatbread",
        image: "/paratha.jpg",
        path: "/paratha/",
        ingredients: ["potatoes", "green chilies", "kashmiri chili powder", "garam masala", "red chili powder", "amchoor", "cumin powder", "ginger", "all-purpose flour", "salt", "oil", "water"]
    },
    {
        id: 21,
        name: "Chickpea Shakshuka in Spiced Tomato Sauce",
        image: "/shakshuka.jpg",
        path: "/shakshuka/",
        ingredients: ["chickpeas", "olive oil", "onion", "red bell pepper", "garlic", "tomatoes", "tomato paste", "spices"]
    },
    {
        id: 22,
        name: "Hakka Noodles – Indo-Chinese Stir Fry",
        image: "/hakkanoodle.jpg",
        path: "/hakkanoodle/",
        ingredients: ["oil", "garlic", "green chili", "ginger", "spring onion", "onion", "capsicum", "cabbage", "carrot", "snap peas", "chili sauce", "soy sauce", "tomato sauce", "pepper", "salt", "vinegar", "hakka noodles"]
    },
    {
        id: 23,
        name: "Moong Dal Khichdi – Light Comfort Meal",
        image: "/khichdi.jpg",
        path: "/khichdi/",
        ingredients: ["yellow moong dal", "white rice", "olive oil", "tomatoes", "onion", "cumin seeds", "potatoes", "green peas", "turmeric", "red chili powder", "green chili", "salt", "water"]
    },
    {
        id: 24,
        name: "Poha – Light Indian Breakfast",
        image: "/poha.jpg",
        path: "/poha/",
        ingredients: ["thick poha", "flattened white rice", "sugar", "salt", "turmeric", "peanuts", "mustard seeds", "cumin", "potatoes", "green chilies", "onion", "curry leaves", "cilantro"]
    },
    {
        id: 25,
        name: "Bhindi Masala – Okra Curry with Onions & Tomatoes",
        image: "/okra.jpg",
        path: "/okra/",
        ingredients: ["okra", "onion", "tomatoes", "indian spices", "oil"]
    },
    {
        id: 26,
        name: "Curd Rice – South Indian Yogurt Rice",
        image: "/curdrice.jpg",
        path: "/curdrice/",
        ingredients: ["white rice", "green chilies", "oil", "mustard seeds", "cumin seeds", "chana dal", "urad dal", "hing", "ginger", "cashews", "yogurt", "cilantro", "carrots", "cucumber", "curry leaves"]
    },
    {
        id: 27,
        name: "Mashed Eggplant – Spiced Baingan Bharta",
        image: "/eggplant.jpg",
        path: "/eggplant/",
        ingredients: ["eggplant", "green chilies", "oil", "coriander powder", "cumin seeds", "onion", "tomatoes", "salt", "hing", "ginger", "turmeric", "red chili powder", "garlic"]
    },
    {
        id: 28,
        name: "Whole Masoor Dal – Brown Lentil Curry",
        image: "/brownlentils.jpg",
        path: "/brownlentils/",
        ingredients: ["brown lentils", "olive oil", "cumin seeds", "green chili", "onion", "garlic", "ginger", "lime juice", "turmeric", "coriander powder", "red chili powder", "water"]
    },
    {
        id: 29,
        name: "Besan Curry – Chickpea Flour Gravy",
        image: "/besan.jpg",
        path: "/besan/",
        ingredients: ["chickpea flour", "oil", "onion", "spring onion", "green chilies", "hing", "cumin seeds", "mustard seeds", "salt", "turmeric", "red chili powder", "coriander powder", "water"]
    },
    {
        id: 30,
        name: "Cabbage Curry – Spiced Indian Sabzi",
        image: "/cabbage.jpg",
        path: "/cabbage/",
        ingredients: ["cabbage", "green peas", "onion", "tomatoes", "garlic", "ginger", "olive oil", "coriander powder", "turmeric", "red chili powder", "cumin seeds", "mustard seeds", "garam masala", "kasuri methi", "salt"]
    },
    {
        id: 31,
        name: "Homemade Instant Pot Yogurt",
        image: "/yogurt.jpg",
        path: "/yogurt/",
        ingredients: ["milk", "yogurt starter"]
    },
    {
        id: 32,
        name: "Easy Onion Curry – Simple Indian Sabzi",
        image: "/onion.jpg",
        path: "/onion/",
        ingredients: ["onion", "cooking oil", "cumin seeds", "mustard seeds", "coriander powder", "hing", "red chili powder", "turmeric", "garam masala", "curry powder", "kitchen king masala", "fenugreek leaves", "green chilies", "salt"]
    },
    {
        id: 33,
        name: "Khaman Dhokla – Soft Chickpea Flour Snack",
        image: "/dhokla.jpg",
        path: "/dhokla/",
        ingredients: ["chickpea flour", "cooking oil", "citric acid", "baking soda", "salt", "hing", "turmeric", "sugar", "ginger", "green chilies", "mustard seeds", "curry leaves", "water"]
    },
    {
        id: 34,
        name: "Rajma Masala – Red Kidney Bean Curry",
        image: "/rajmah.jpg",
        path: "/rajmah/",
        ingredients: ["kidney beans", "onion", "tomatoes", "ginger", "garlic", "indian spices", "oil", "salt"]
    },
    {
        id: 35,
        name: "Mexican Rice with Black Beans, Corn & Peppers",
        image: "/ricebeans.jpg",
        path: "/riceandbeans/",
        ingredients: ["white rice", "black beans", "corn", "red bell pepper", "green bell pepper", "onion", "garlic", "olive oil", "cilantro", "green onion", "chili powder", "salt", "black pepper"]
    },
    {
        id: 36,
        name: "Sabudana Khichdi – Sago Pearl Pilaf",
        image: "/sagopearls.jpg",
        path: "/sagopearls/",
        ingredients: ["sabudana", "tapioca pearls", "potatoes", "peanuts", "green chilies", "cumin seeds", "oil", "sugar", "salt", "cilantro"]
    },
    {
        id: 37,
        name: "One-Pot Soy Chorizo Rice",
        image: "/chorizorice.jpg",
        path: "/chorizorice/",
        ingredients: ["olive oil", "garlic", "yellow onion", "tomato paste", "white rice", "chili powder", "cumin", "vegetable broth", "jalapeno", "bell pepper", "soy chorizo", "black beans", "corn", "cilantro", "lime juice"]
    },
    {
        id: 38,
        name: "Creamy Broccoli Soup",
        image: "/broccoli.jpg",
        path: "/broccoli/",
        ingredients: ["broccoli", "onion", "garlic", "potato", "milk", "dairy-free milk", "water", "salt", "black pepper", "corn flour", "butter"]
    },
    {
        id: 39,
        name: "Mushroom Masala Curry",
        image: "/mushroom.jpg",
        path: "/mushroom/",
        ingredients: ["mushrooms", "onion", "tomatoes", "garlic", "ginger", "green chilies", "cumin seeds", "coriander powder", "turmeric", "red chili powder", "garam masala", "yogurt", "salt", "cilantro"]
    },
    {
        id: 40,
        name: "Shahi Paneer – Creamy Royal Indian Curry",
        image: "/paneer.jpg",
        path: "/paneer/",
        ingredients: ["paneer", "onion", "tomatoes", "cashews", "garlic", "ginger", "green chilies", "cumin seeds", "coriander powder", "turmeric", "red chili powder", "garam masala", "yogurt", "salt", "cilantro"]
    },
    {
        id: 41,
        name: "Palak Besan – Spinach Gram Flour Curry",
        image: "/spinachbesan.jpg",
        path: "/spinachbesan/",
        ingredients: ["spinach", "onion", "tomatoes", "garlic", "ginger", "green chilies", "besan", "hing", "cumin seeds", "coriander powder", "turmeric", "red chili powder", "garam masala", "sugar", "water", "salt", "cilantro"]
    },
    {
        id: 42,
        name: "Rajgira Halwa – Amaranth Flour Dessert",
        image: "/rajgirahalwa.jpg",
        path: "/rajgirahalwa/",
        ingredients: ["rajgira flour", "amaranth flour", "ghee", "milk", "water", "jaggery", "sugar", "cardamom"]
    },
    {
        id: 43,
        name: "Couscous Black Bean Bowl with Enchilada Sauce",
        image: "/couscousblackbeanbowl.png",
        path: "/couscousblackbeanbowl/",
        ingredients: ["couscous", "water", "vegetable broth", "cilantro", "olive oil", "enchilada sauce", "smoked paprika", "salt", "black pepper", "cumin powder", "red bell pepper", "black beans"]
    },
    {
        id: 44,
        name: "Bombay Veg Sandwich – Street Style Masala Toast",
        image: "/masalasandwich.png",
        path: "/masalasandwich/",
        ingredients: ["bread", "potatoes", "butter", "onion", "capsicum", "ginger-garlic paste", "cilantro chutney", "green chili", "turmeric", "red chili powder", "garam masala", "cumin seeds", "oil", "salt", "cucumber", "tomatoes", "beetroot", "cheese"]
    },
    {
        id: 45,
        name: "Chukauni – Nepali Yogurt Potato Salad",
        image: "/potatosalad.png",
        path: "/potatosalad",
        ingredients: ["potatoes", "yogurt", "onion", "green chilies", "mustard seeds", "cumin seeds", "turmeric", "oil", "salt", "red chili powder", "cilantro"]
    },
    {
        id: 46,
        name: "Quinoa Moong Dal Khichdi – Healthy One-Pot Meal",
        image: "/quinoamoongdal.jpg",
        path: "/quinoamoongdal",
        ingredients: ["quinoa", "yellow moong dal", "green moong dal", "onion", "tomatoes", "green chili", "garlic", "cumin seeds", "turmeric", "coriander powder", "ghee", "oil", "salt", "cilantro"]
    },
    {
        id: 47,
        name: "Kesar Peda – Saffron Milk Fudge",
        image: "/kesarpeda.jpg",
        path: "/kesarpeda/",
        ingredients: ["milk powder", "condensed milk", "saffron", "cardamom", "ghee"]
    },
    {
        id: 48,
        name: "Couscous Salad with Walnuts & Balsamic Dressing",
        image: "/couscousbalsamic.jpg",
        path: "/couscousbalsamic/",
        ingredients: ["cucumber", "red bell pepper", "purple cabbage", "red onion", "green onion", "parsley", "walnuts", "couscous", "balsamic vinegar", "olive oil", "dijon mustard", "maple syrup", "cumin", "salt", "black pepper"]
    },
    {
        id: 49,
        name: "Ashwagandha Apple Juice – Wellness Drink",
        image: "/ashwagandhaapplejuice.png",
        path: "/ashwagandhaapplejuice/",
        ingredients: ["apple", "ashwagandha powder", "chaat masala", "lemon juice", "water", "cinnamon", "ice cubes", "honey", "maple syrup", "mint"]
    },
    {
        id: 50,
        name: "Sooji Halwa – Rava Sheera Dessert",
        image: "/soojihalwa.jpg",
        path: "/soojihalwa/",
        ingredients: ["sooji", "semolina", "ghee", "sugar", "water", "cardamom", "cashews", "raisins", "saffron"]
    },
    {
        id: 51,
        name: "Moong Dal Khichdi – Healthy Indian Comfort Food",
        image: "/moongdalkhichdi.png",
        path: "/moongdalkhichdi/",
        ingredients: ["white rice", "moong dal", "turmeric", "cumin", "ghee", "salt"]
    },
    {
        id: 52,
        name: "Ginger Cardamom Masala Chai – Authentic Indian Milk Tea",
        image: "/masalachai.png",
        path: "/masalachai/",
        ingredients: ["black tea", "ginger", "green cardamom", "milk", "sugar", "water"]
    },
    {
        id: 53,
        name: "Aloo Tamatar Pyaz Ki Sabji – Easy Indian Potato Tomato Onion Curry",
        image: "/alootamatarpyaz.jpg",
        path: "/alootamatarpyaz/",
        ingredients: ["potatoes", "tomatoes", "onion", "vegetable oil", "cumin seeds", "hing", "ginger", "green chilies", "turmeric", "red chili powder", "coriander powder", "cumin powder", "garam masala"]
    },
    {
        id: 54,
        name: "Bhandare Wale Aloo – Temple-Style Potato Tomato Curry",
        image: "/bhandarewalealoo.jpg",
        path: "/bhandarewalealoo/",
        ingredients: ["potatoes", "tomatoes", "ginger", "indian spices"]
    },
    {
        id: 55,
        name: "Besan Green Pepper Curry with Yogurt",
        image: "/besangreenpeppercurry.png",
        path: "/besangreenpeppercurry/",
        ingredients: ["green bell peppers", "onion", "besan", "yogurt", "water", "cooking oil", "cumin seeds", "turmeric", "coriander powder", "red chili powder", "ginger-garlic paste", "garam masala", "kasuri methi"]
    },
    {
        id: 56,
        name: "Mumbai Tawa Pulao",
        image: "/tawapulao.jpg",
        path: "/tawapulao/",
        ingredients: ["white rice", "mixed vegetables", "tomatoes", "bell peppers", "butter", "pav bhaji masala", "lemon juice", "cilantro", "yogurt", "raita"]
    },
    {
        id: 57,
        name: "Creamy Chickpea & Lentil Curry with Methi",
        image: "/chickpealentilcurry.jpg",
        path: "/chickpealentilcurry/",
        ingredients: ["chickpeas", "brown lentils", "water", "salt", "turmeric", "methi", "cashews", "tomatoes", "onion", "ginger", "garlic", "indian spices"]
    },
    {
        id: 58,
        name: "Tofu Matar Masala Curry",
        image: "/tofumatarcurry.png",
        path: "/tofumatarcurry/",
        ingredients: [
            "tofu",
            "green peas",
            "cashews",
            "onion",
            "tomatoes",
            "green chilies",
            "garlic",
            "ginger",
            "oil",
            "cumin seeds",
            "turmeric powder",
            "coriander powder",
            "red chili powder",
            "garam masala",
            "kasuri methi",
            "salt",
            "cilantro"
        ]
    },
];

export default recipes;