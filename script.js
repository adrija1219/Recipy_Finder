/*
----------------------------------------
Recipe Modal JavaScript
----------------------------------------
*/

// Since you don't have a database, we'll store the recipes in a simple object.
// The key (e.g., "Chicken Handi") MUST EXACTLY match the <h2> text in your HTML.
const recipeData = {
    "Chicken Handi": {
        img: "Images/chicken_handi.png",
        ingredients: ["500g Chicken", "1 cup Yogurt", "2 Onions", "2 Tomatoes", "Ginger-Garlic Paste", "Spices"],
        instructions: [ "Marinate chicken in yogurt and spices for 30 minutes.",
                        "Sauté onions, ginger-garlic paste and tomatoes.",
                        "Add chicken and cook until tender.",
                        "Garnish with cilantro and serve."
                    ]
    },
    "Chole Bhature": {
        img: "Images/chole_bhature.png",
        ingredients: ["1 cup Chickpeas", "2 cups All-Purpose Flour", "1/2 cup Yogurt", "Spices", "Oil for frying"],
        instructions: ["Boil chickpeas with spices.",
                      "Prepare a dough for bhature with flour and yogurt", 
                      "let it rest. 3.Fry the bhature until golden and fluffy.",
                      "Serve hot with the chole."]
    },
    "Chocolate Smoothie": {
        img: "Images/chocolate_smoothie.png",
        ingredients: ["1 Banana", "1 cup Milk", "2 tbsp Cocoa Powder", "1 tbsp Honey", "Ice cubes"],
        instructions: ["Add all ingredients to a blender.",
                      "Blend until smooth and creamy.",
                      "Pour into a glass and serve immediately."]
    },
    "Noodles": {
        img: "Images/noodles.png",
        ingredients: ["1 packet Noodles", "1 cup mixed Vegetables", "1 tbsp Soy Sauce", "1 tsp Vinegar", "Oil"],
        instructions: ["Boil noodles as per package instructions.",
                       "Sauté vegetables in a wok.",
                       "Add boiled noodles, soy sauce, and vinegar.", 
                       "Toss well and serve."]
    },
    "Dosa": {
        img: "Images/dosa.png",
        ingredients: ["1 cup Rice", "1/2 cup Urad Dal", "Salt", "Oil"],
        instructions: ["Soak rice and dal, then grind to a smooth batter.", 
                       "Ferment batter overnight.", 
                       "Spread batter on a hot tawa, drizzle oil, and cook until crisp.", 
                       "Serve with chutney."]
    },
    "Momos": {
        img: "Images/momo.png",
        ingredients: ["1 cup All-Purpose Flour", "1 cup minced Vegetables", "Soy Sauce", "Ginger", "Garlic"],
        instructions: ["Knead dough for wrappers.", 
            "Sauté vegetables with soy sauce and spices for filling.", 
            "Fill wrappers and shape them.", 
            "Steam for 10-12 minutes."]
    },
    "Pizza": {
        img: "Images/pizza.png",
        ingredients: ["1 Pizza Base", "1/2 cup Pizza Sauce", "1 cup Mozzarella Cheese", "Toppings (e.g., peppers, onions)"],
        instructions: ["Spread sauce on the pizza base.",
            "Sprinkle cheese and add toppings.", 
            "Bake in a preheated oven at 200°C for 15-20 minutes."]
    },
    "Pasta": {
        img: "Images/pasta.png",
        ingredients: ["1 cup Pasta", "2 cups Tomato Sauce", "Vegetables", "Herbs", "Cheese"],
        instructions: ["Boil pasta until al dente.", "Sauté vegetables.", "Add tomato sauce and herbs.",  
            "Mix in boiled pasta and top with cheese."]
    },
    "Pastry": {
        img: "Images/pastry.png",
        ingredients: ["Puff Pastry Sheets", "Fruit Filling", "Egg Wash"],
        instructions: ["Cut pastry sheets into desired shapes.", 
            "Add a spoonful of fruit filling.",
            "Fold and seal the edges.",
             "Brush with egg wash and bake until golden brown."]
    }
};

// --- Get all the elements we need ---
const allRecipeLinks = document.querySelectorAll('.recipe-card a');
const modal = document.getElementById('recipe-modal');
const closeModalBtn = document.querySelector('.modal-close');
const searchInput = document.querySelector('.search-box input');
const recipeCards = document.querySelectorAll('.recipe-card');
const searchForm = document.querySelector('.search-box');

// Modal content elements
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const modalIngredients = document.getElementById('modal-ingredients');
const modalInstructions = document.getElementById('modal-instructions');


// --- Functions to open and close the modal ---

function openModal(recipe) {
    // 1. Populate the modal with the recipe data
    modalTitle.textContent = recipe.name;
    modalImage.src = recipe.data.img;

    // 2. Clear old ingredients list
    modalIngredients.innerHTML = '';
    modalInstructions.innerHTML = '';

    // 3. Add new ingredients
    recipe.data.ingredients.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        modalIngredients.appendChild(li);
    });

    // 4. Add new instructions
    let instructions = recipe.data.instructions;
    if (typeof instructions === 'string') {
        instructions = instructions.split(/\d+\./).filter(s => s.trim()).map(s => s.trim());
    }
    instructions.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step.replace(/^\d+\.\s*/, ''); // Remove leading number and dot
        modalInstructions.appendChild(li); // Adds the <li> to the <ul>
    });

    // 5. Show the modal
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}


// --- Add Event Listeners ---

// 1. Listen for clicks on ALL "View Recipe" links
allRecipeLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        // Stop the link from trying to go to href="#"
        event.preventDefault(); 
        
        // Find the parent .recipe-card
        const card = event.target.closest('.recipe-card');
        
        // Get the recipe name from the <h2> tag
        // .innerText is used to ignore the <u> tag
        const recipeName = card.querySelector('h2').innerText; 
        
        // Find the recipe in our data object
        const recipe = {
            name: recipeName,
            data: recipeData[recipeName]
        };

        // If we found the recipe, open the modal with its data
        if (recipe.data) {
            openModal(recipe);
        } else {
            alert('Sorry, recipe details are not available.');
        }
    });
});

// 2. Listen for a click on the close button
closeModalBtn.addEventListener('click', closeModal);

// 3. Listen for a click on the background (to close modal)
modal.addEventListener('click', function(event) {
    // If the user clicked on the backdrop (and not the content), close it
    if (event.target === modal) {
        closeModal();
    }
});

// 4. Search functionality
searchInput.addEventListener('input', function() {
    const query = searchInput.value.toLowerCase().trim();

    recipeCards.forEach(card => {
        const recipeName = card.querySelector('h2').innerText.toLowerCase();
        if (recipeName.includes(query) || query === '') {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Prevent form submission on search
searchForm.addEventListener('submit', function(event) {
    event.preventDefault();
});
