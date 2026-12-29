var meals = [
    {
        name: "Caprese Sandwich",
        description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
        image: "imgs/crespeSandwitch.jpg",
        difficulty: "Easy",
        cuisine: "Italian",
        rating: 4.5,
        reviews: 189,
        prepTime: "10 min",
        cookTime: "5 min",
        servings: "2 people",
        ingredients: [
            "1 ciabatta bread",
            "200g fresh mozzarella, sliced",
            "2 large tomatoes, sliced",
            "Fresh basil leaves",
            "3 tablespoons pesto",
            "2 tablespoons balsamic glaze",
            "Olive oil",
            "Salt and pepper"
        ],
        instructions: [
            "Slice ciabatta bread in half horizontally.",
            "Toast bread lightly until just crispy.",
            "Spread pesto on both sides of bread.",
            "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
            "Drizzle with olive oil and balsamic glaze. Season with salt and pepper."
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "22g",
            carbs: "48g",
            fat: "22g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips: [
            "Use ripe, in-season tomatoes for best flavor",
            "Buffalo mozzarella is traditional but harder to slice",
            "Toast bread lightly - not too crispy",
            "Add prosciutto or salami for a heartier sandwich"
        ]
    },

    {
        name: "Classic Beef Burger",
        description: "Juicy homemade burger with all the fixings",
        image: "/imgs/burger.jpg",
        difficulty: "Easy",
        cuisine: "American",
        rating: 4.6,
        reviews: 421,
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        ingredients: [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments"
        ],
        instructions: [
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
        ],
        nutrition: {
            calories: "650 kcal",
            protein: "38g",
            carbs: "42g",
            fat: "35g",
            fiber: "2g",
            sodium: "920mg"
        },
        tips: [
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor"
        ]
    },

    {
        name: "Honey Garlic Salmon",
        description: "Pan-seared salmon with a sweet and savory glaze",
        image: "/imgs/honey.jpg",
        difficulty: "Easy",
        cuisine: "Seafood",
        rating: 4.9,
        reviews: 187,
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "2 people",
        ingredients: [
            "2 salmon fillets (6oz each)",
            "3 tablespoons honey",
            "2 tablespoons soy sauce",
            "4 cloves garlic, minced",
            "1 tablespoon olive oil",
            "1 teaspoon fresh ginger, grated",
            "Sesame seeds for garnish",
            "Green onions, sliced"
        ],
        instructions: [
            "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
            "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
            "Heat olive oil in a large skillet over medium-high heat.",
            "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
            "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
            "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."
        ],
        nutrition: {
            calories: "380 kcal",
            protein: "35g",
            carbs: "28g",
            fat: "14g",
            fiber: "0g",
            sodium: "720mg"
        },
        tips: [
            "Don't overcook salmon - it should be slightly pink in the center",
            "Use wild-caught salmon for best flavor and nutrition",
            "Let the sauce caramelize slightly for deeper flavor",
            "Pair with steamed broccoli or asparagus for a complete meal"
        ]
    },

    {
        name: "French Onion Soup",
        description: "Rich beef broth with caramelized onions and melted cheese",
        image: "/imgs/FrenchOnionSoup.jpg",
        difficulty: "Intermediate",
        cuisine: "Mediterranean",
        rating: 4.7,
        reviews: 267,
        prepTime: "15 min",
        cookTime: "60 min",
        servings: "4 people",
        extendedPreparation: true,
        ingredients: [
            "4 large onions, thinly sliced",
            "4 tablespoons butter",
            "1 liter beef broth",
            "1/2 cup white wine",
            "2 bay leaves",
            "Fresh thyme",
            "Baguette slices",
            "200g Gruyère cheese, grated"
        ],
        instructions: [
            "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
            "Add white wine and deglaze the pot, scraping up brown bits.",
            "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
            "Meanwhile, toast baguette slices until golden.",
            "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
            "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
        ],
        nutrition: {
            calories: "380 kcal",
            protein: "18g",
            carbs: "36g",
            fat: "18g",
            fiber: "4g",
            sodium: "980mg"
        },
        tips: [
            "Patience is key - don't rush the onion caramelization",
            "Use good quality beef broth for best flavor",
            "Gruyère can be substituted with Swiss cheese",
            "Watch carefully when broiling to avoid burning"
        ]
    },

    {
        name: "Lasagna Bolognese",
        description: "Layered Italian pasta with rich meat sauce and béchamel",
        image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=800&auto=format&fit=crop",
        difficulty: "Intermediate",
        cuisine: "Italian",
        rating: 4.9,
        reviews: 478,
        prepTime: "30 min",
        cookTime: "90 min",
        servings: "4 people",
        extendedPreparation: true,
        ingredients: [
            "12 lasagna sheets",
            "500g ground beef",
            "400g canned tomatoes",
            "1 onion, diced",
            "2 carrots, diced",
            "500ml béchamel sauce",
            "200g mozzarella, grated",
            "100g parmesan cheese",
            "Fresh basil"
        ],
        instructions: [
            "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
            "Cook lasagna sheets according to package directions. Drain and set aside.",
            "Preheat oven to 180°C (350°F).",
            "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
            "Top final layer with béchamel, mozzarella, and parmesan cheese.",
            "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
        ],
        nutrition: {
            calories: "680 kcal",
            protein: "42g",
            carbs: "58g",
            fat: "28g",
            fiber: "6g",
            sodium: "920mg"
        },
        tips: [
            "Make bolognese sauce a day ahead for better flavor",
            "Don't skip the resting time after baking",
            "Use fresh pasta sheets for best texture",
            "Freeze leftovers in individual portions"
        ]
    },

    {
        name: "Beef Tacos",
        description: "Flavorful Mexican tacos with seasoned ground beef",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop",
        difficulty: "Easy",
        cuisine: "American",
        rating: 4.6,
        reviews: 278,
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        ingredients: [
            "500g ground beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar cheese",
            "Sour cream",
            "Salsa"
        ],
        instructions: [
            "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
            "Add diced onion and cook until softened, about 5 minutes.",
            "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
            "Warm taco shells according to package directions.",
            "Fill each shell with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "26g",
            carbs: "32g",
            fat: "20g",
            fiber: "4g",
            sodium: "780mg"
        },
        tips: [
            "Drain excess fat from beef for healthier tacos",
            "Warm shells in oven for better texture",
            "Prepare all toppings before cooking beef",
            "Use ground turkey for a lighter option"
        ]
    },

    {
        name: "Chicken Stir-Fry",
        description: "Quick and healthy stir-fry with colorful vegetables",
        image: "/imgs/ChickenStirFry.jpg",
        difficulty: "Easy",
        cuisine: "Asian",
        rating: 4.5,
        reviews: 324,
        prepTime: "15 min",
        cookTime: "15 min",
        servings: "4 people",
        ingredients: [
            "500g chicken breast, sliced",
            "2 bell peppers, sliced",
            "1 broccoli head, florets",
            "2 carrots, julienned",
            "3 tablespoons soy sauce",
            "2 tablespoons oyster sauce",
            "1 tablespoon sesame oil",
            "2 cloves garlic, minced",
            "Fresh ginger, grated"
        ],
        instructions: [
            "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
            "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
            "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
            "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
            "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
            "Serve immediately over steamed rice or noodles."
        ],
        nutrition: {
            calories: "320 kcal",
            protein: "34g",
            carbs: "18g",
            fat: "12g",
            fiber: "5g",
            sodium: "840mg"
        },
        tips: [
            "Cut all ingredients before starting to cook",
            "Keep heat high for authentic stir-fry texture",
            "Don't overcrowd the wok or vegetables will steam",
            "Add cashews or peanuts for extra crunch"
        ]
    },

    {
        name: "BBQ Pulled Pork",
        description: "Slow-cooked tender pork in smoky barbecue sauce",
        image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=800&auto=format&fit=crop",
        difficulty: "Easy",
        cuisine: "American",
        rating: 4.7,
        reviews: 412,
        prepTime: "15 min",
        cookTime: "240 min",
        servings: "4 people",
        extendedPreparation: true,
        ingredients: [
            "1kg pork shoulder",
            "1 cup BBQ sauce",
            "1/2 cup apple cider vinegar",
            "2 tablespoons brown sugar",
            "1 tablespoon paprika",
            "1 tablespoon garlic powder",
            "Burger buns",
            "Coleslaw for serving"
        ],
        instructions: [
            "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
            "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
            "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
            "Remove pork and shred with two forks. Discard excess fat.",
            "Return shredded pork to slow cooker, mix with BBQ sauce.",
            "Serve on toasted buns with coleslaw on top."
        ],
        nutrition: {
            calories: "620 kcal",
            protein: "48g",
            carbs: "52g",
            fat: "22g",
            fiber: "3g",
            sodium: "1180mg"
        },
        tips: [
            "Use pork shoulder for best results - it stays moist",
            "Let pork rest before shredding for juicier meat",
            "Make your own BBQ sauce for better flavor",
            "Leftovers freeze well for up to 3 months"
        ]
    },

    {
        name: "Mediterranean Quinoa Bowl",
        description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
        difficulty: "Easy",
        cuisine: "Mediterranean",
        rating: 4.5,
        reviews: 156,
        prepTime: "20 min",
        cookTime: "35 min",
        servings: "2 people",
        ingredients: [
            "1 cup quinoa",
            "Cherry tomatoes, halved",
            "Cucumber, diced",
            "Red onion, sliced",
            "Kalamata olives",
            "Feta cheese, crumbled",
            "Fresh parsley",
            "Tahini dressing"
        ],
        instructions: [
            "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
            "While quinoa cooks, prepare all vegetables and set aside.",
            "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
            "Fluff cooked quinoa with a fork and let cool slightly.",
            "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
            "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "18g",
            carbs: "58g",
            fat: "20g",
            fiber: "10g",
            sodium: "540mg"
        },
        tips: [
            "Rinse quinoa well to remove bitter coating",
            "Let quinoa cool before adding fresh ingredients",
            "Make extra tahini dressing - it keeps well in the fridge",
            "Add grilled chicken or chickpeas for extra protein"
        ]
    }
];

function displayIngredients(list) {
    var text = "";
    for (var i = 0; i < list.length; i++) {
        text += `<li class="d-flex align-items-center gap-2 mb-2">
                    <span class="number rounded-circle d-flex align-items-center justify-content-center text-white fw-bold">${i + 1}</span>
                    ${list[i]}
                </li>`;
    }
    document.getElementById("ingredientsList").innerHTML = text;
}

function displayInstructions(list) {
    var text = "";
    for (var i = 0; i < list.length; i++) {
        text += `<div class="d-flex gap-3 mb-4">
                    <span class="step-number rounded-4 d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0">${i + 1}</span>
                    <span class="pt-2 text-secondary">${list[i]}</span>
                </div>`;
    }
    document.getElementById("instructionsList").innerHTML = text;
}

function displayTips(list) {
    var text = "";
    for (var i = 0; i < list.length; i++) {
        text += `<div class="tip d-flex align-items-center gap-2 rounded-3 p-3 mb-3">
                    <i class="fa-solid fa-circle-check"></i>
                    ${list[i]}
                </div>`;
    }
    document.getElementById("tipsList").innerHTML = text;
}

var lastIndex = -1;
function displayMeal() {
    var index;
    do {
        index = Math.floor(Math.random() * meals.length);
    } while (meals.length > 1 && index === lastIndex);
    lastIndex = index;
    var meal = meals[index];

    var extendedAlert = document.getElementById("extendedAlert");
    if (meal.extendedPreparation) {
        extendedAlert.classList.remove("d-none");
    } else {
        extendedAlert.classList.add("d-none");
    }
    document.getElementById("mealImage").src = meal.image;
    document.getElementById("mealName").innerHTML = meal.name;
    document.getElementById("mealDescription").innerHTML = meal.description;
    document.getElementById("difficulty").innerHTML = meal.difficulty;
    document.getElementById("cuisine").innerHTML = meal.cuisine;
    document.getElementById("mealRating").innerHTML = meal.rating;
    document.getElementById("mealReviews").innerHTML = "(" + meal.reviews + " reviews)";
    document.getElementById("prepTime").innerHTML = meal.prepTime;
    document.getElementById("cookTime").innerHTML = meal.cookTime;
    document.getElementById("servings").innerHTML = meal.servings;
    document.getElementById("calories").innerHTML = meal.nutrition.calories;
    document.getElementById("protein").innerHTML = meal.nutrition.protein;
    document.getElementById("carbs").innerHTML = meal.nutrition.carbs;
    document.getElementById("fat").innerHTML = meal.nutrition.fat;
    document.getElementById("fiber").innerHTML = meal.nutrition.fiber;
    document.getElementById("sodium").innerHTML = meal.nutrition.sodium;
    displayIngredients(meal.ingredients);
    displayInstructions(meal.instructions);
    displayTips(meal.tips);
}
document.getElementById("anotherBtn").addEventListener("click", displayMeal);
displayMeal();