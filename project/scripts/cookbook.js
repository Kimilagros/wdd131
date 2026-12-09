const recipes = [
  {
    id: "ceviche",
    name: "Classic Ceviche",
    region: "Coast",
    category: "Starter",
    time: "30 min",
    baseServings: 4,
    ingredients: [
      { amount: 600, unit: "g", name: "fresh white fish (sea bass or flounder)" },
      { amount: 12, unit: "", name: "limes, juice only" },
      { amount: 1, unit: "", name: "ají limo pepper, chopped" },
      { amount: 1, unit: "", name: "red onion, thinly sliced" },
      { amount: 2, unit: "tbsp", name: "chopped cilantro" },
      { amount: 2, unit: "", name: "cooked sweet potatoes" },
      { amount: null, unit: "", name: "salt to taste" }
    ],
    steps: [
      "Cut the fish into cubes and season with salt and pepper.",
      "Squeeze the limes and mix the juice with the fish and the ají limo.",
      "Add the onion and cilantro.",
      "Serve right away with sweet potato and corn. The fish should stay juicy."
    ]
  },
  {
    id: "lomo",
    name: "Lomo Saltado",
    region: "Coast",
    category: "Main dish",
    time: "35 min",
    baseServings: 4,
    ingredients: [
      { amount: 500, unit: "g", name: "beef tenderloin, cut into strips" },
      { amount: 1, unit: "", name: "red onion, in wedges" },
      { amount: 2, unit: "", name: "tomatoes, in wedges" },
      { amount: 1, unit: "", name: "ají amarillo, in strips" },
      { amount: 3, unit: "tbsp", name: "soy sauce" },
      { amount: 2, unit: "tbsp", name: "vinegar" },
      { amount: 500, unit: "g", name: "french fries" },
      { amount: 2, unit: "cups", name: "white rice" }
    ],
    steps: [
      "Heat a skillet over very high heat with oil.",
      "Sear the beef in batches and set aside.",
      "Stir-fry the onion, tomato, and ají.",
      "Return the beef to the pan and add the soy sauce and vinegar.",
      "Toss with the fries and serve with rice."
    ]
  },
  {
    id: "aji",
    name: "Ají de Gallina",
    region: "Coast",
    category: "Main dish",
    time: "60 min",
    baseServings: 4,
    ingredients: [
      { amount: 500, unit: "g", name: "chicken breast" },
      { amount: 4, unit: "", name: "ají amarillo peppers, seeds and veins removed" },
      { amount: 4, unit: "slices", name: "bread soaked in milk" },
      { amount: 1, unit: "cup", name: "evaporated milk" },
      { amount: 0.5, unit: "cup", name: "walnuts" },
      { amount: 1, unit: "", name: "onion, chopped" },
      { amount: 2, unit: "cloves", name: "garlic" },
      { amount: 50, unit: "g", name: "Parmesan cheese" }
    ],
    steps: [
      "Boil the chicken, shred it, and save the broth.",
      "Blend the ají with the bread, milk, walnuts, and a little broth.",
      "Sauté the onion and garlic, add the sauce, and cook for 10 minutes.",
      "Stir in the chicken and the Parmesan.",
      "Serve with rice, potatoes, and olives."
    ]
  },
  {
    id: "causa",
    name: "Causa Limeña",
    region: "Coast",
    category: "Starter",
    time: "45 min",
    baseServings: 6,
    ingredients: [
      { amount: 1, unit: "kg", name: "cooked yellow potatoes" },
      { amount: 4, unit: "", name: "limes, juice only" },
      { amount: 3, unit: "tbsp", name: "ají amarillo paste" },
      { amount: 300, unit: "g", name: "cooked shredded chicken" },
      { amount: 0.5, unit: "cup", name: "mayonnaise" },
      { amount: 2, unit: "", name: "avocados" },
      { amount: 3, unit: "tbsp", name: "oil" }
    ],
    steps: [
      "Mash the hot potatoes and knead with the lime juice, ají paste, and oil.",
      "Mix the chicken with the mayonnaise.",
      "Build layers: potato dough, avocado, chicken, and another layer of dough.",
      "Chill for 30 minutes and serve cold."
    ]
  },
  {
    id: "quinoa",
    name: "Quinoa Soup",
    region: "Andes",
    category: "Soup",
    time: "40 min",
    baseServings: 4,
    ingredients: [
      { amount: 1, unit: "cup", name: "rinsed quinoa" },
      { amount: 2, unit: "", name: "potatoes, cubed" },
      { amount: 1, unit: "", name: "carrot, cubed" },
      { amount: 1, unit: "", name: "onion, chopped" },
      { amount: 1.5, unit: "L", name: "broth" },
      { amount: null, unit: "", name: "huacatay or parsley to taste" }
    ],
    steps: [
      "Sauté the onion in a pot.",
      "Add the broth and the quinoa.",
      "After 15 minutes, add the potato and carrot.",
      "Cook until everything is tender and finish with the herbs."
    ]
  },
  {
    id: "juane",
    name: "Chicken Juane",
    region: "Amazon",
    category: "Main dish",
    time: "90 min",
    baseServings: 6,
    ingredients: [
      { amount: 2, unit: "cups", name: "uncooked rice" },
      { amount: 500, unit: "g", name: "chicken pieces" },
      { amount: 4, unit: "", name: "hard-boiled egg yolks" },
      { amount: 8, unit: "", name: "olives" },
      { amount: 1, unit: "tsp", name: "palillo (turmeric)" },
      { amount: 6, unit: "", name: "bijao leaves" }
    ],
    steps: [
      "Cook the rice with the palillo until done.",
      "Cook the chicken pieces until tender.",
      "On each leaf, place rice, a piece of chicken, a yolk, and an olive.",
      "Wrap, tie, and boil for 60 minutes."
    ]
  }
];

const FAVORITES_KEY = "sabores-favorites";

function getFavorites() {
  const saved = localStorage.getItem(FAVORITES_KEY);
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function updateFavoriteCount() {
  const countElement = document.querySelector("#fav-count");
  const total = getFavorites().length;
  const plural = total === 1 ? "" : "s";

  if (total > 0) {
    countElement.textContent = `You have ${total} favorite recipe${plural}.`;
  } else {
    countElement.textContent = "";
  }
}

function formatAmount(number) {
  const rounded = Math.round(number * 4) / 4;
  const whole = Math.floor(rounded);
  const fractions = { 0: "", 0.25: "¼", 0.5: "½", 0.75: "¾" };
  const fractionText = fractions[rounded - whole];

  if (whole === 0 && fractionText !== "") {
    return fractionText;
  }
  return `${whole}${fractionText}`;
}

function buildIngredientList(recipe, servings) {
  const items = recipe.ingredients.map(function (ingredient) {
    let amountText = "";
    if (ingredient.amount !== null) {
      const scaled = ingredient.amount * servings / recipe.baseServings;
      amountText = `<strong>${formatAmount(scaled)}</strong>`;
    }
    return `<li>${amountText} ${ingredient.unit} ${ingredient.name}</li>`;
  });
  return items.join("");
}

function buildCard(recipe, favorites) {
  const isFavorite = favorites.includes(recipe.id);
  const favoriteLabel = isFavorite ? "♥ Favorite" : "♡ Favorite";
  const stepItems = recipe.steps.map(function (step) {
    return `<li>${step}</li>`;
  });

  return `
    <article class="card" data-id="${recipe.id}" data-servings="${recipe.baseServings}">
      <img src="images/${recipe.id}.svg" alt="${recipe.name}: illustration of the finished dish" width="600" height="400" loading="lazy">
      <div class="card-body">
        <button class="fav" aria-pressed="${isFavorite}" aria-label="Mark ${recipe.name} as a favorite">${favoriteLabel}</button>
        <h2>${recipe.name}</h2>
        <p class="meta">${recipe.region} | ${recipe.category} | ${recipe.time}</p>
        <details>
          <summary>View recipe</summary>
          <div class="servings">
            <button class="minus" aria-label="Fewer servings">−</button>
            <span><output>${recipe.baseServings}</output> servings</span>
            <button class="plus" aria-label="More servings">+</button>
          </div>
          <h3>Ingredients</h3>
          <ul class="ing">${buildIngredientList(recipe, recipe.baseServings)}</ul>
          <h3>Preparation</h3>
          <ol class="steps">${stepItems.join("")}</ol>
          <p class="meta">Total time: ${recipe.time}</p>
        </details>
      </div>
    </article>`;
}

function showRecipes() {
  const region = document.querySelector("#f-region").value;
  const category = document.querySelector("#f-cat").value;
  const onlyFavorites = document.querySelector("#f-fav").checked;
  const favorites = getFavorites();

  const matches = recipes.filter(function (recipe) {
    const regionOk = region === "" || recipe.region === region;
    const categoryOk = category === "" || recipe.category === category;
    const favoriteOk = !onlyFavorites || favorites.includes(recipe.id);
    return regionOk && categoryOk && favoriteOk;
  });

  const cards = matches.map(function (recipe) {
    return buildCard(recipe, favorites);
  });
  document.querySelector("#gallery").innerHTML = cards.join("");

  const plural = matches.length === 1 ? "" : "s";
  document.querySelector("#count").textContent = `${matches.length} recipe${plural}`;
  document.querySelector("#empty").hidden = matches.length > 0;
}

function toggleFavorite(recipe, button) {
  let favorites = getFavorites();

  if (favorites.includes(recipe.id)) {
    favorites = favorites.filter(function (id) {
      return id !== recipe.id;
    });
  } else {
    favorites.push(recipe.id);
  }
  saveFavorites(favorites);
  updateFavoriteCount();

  if (document.querySelector("#f-fav").checked) {
    showRecipes();
  } else {
    const isFavorite = favorites.includes(recipe.id);
    button.setAttribute("aria-pressed", isFavorite);
    button.textContent = isFavorite ? "♥ Favorite" : "♡ Favorite";
  }
}

function changeServings(card, recipe, change) {
  let servings = Number(card.dataset.servings) + change;

  if (servings < 1) {
    servings = 1;
  }
  if (servings > 20) {
    servings = 20;
  }

  card.dataset.servings = servings;
  card.querySelector("output").textContent = servings;
  card.querySelector(".ing").innerHTML = buildIngredientList(recipe, servings);
}

function handleGalleryClick(event) {
  const card = event.target.closest(".card");
  if (card === null) {
    return;
  }

  const recipe = recipes.find(function (item) {
    return item.id === card.dataset.id;
  });
  const favoriteButton = event.target.closest(".fav");
  const plusButton = event.target.closest(".plus");
  const minusButton = event.target.closest(".minus");

  if (favoriteButton) {
    toggleFavorite(recipe, favoriteButton);
  } else if (plusButton) {
    changeServings(card, recipe, 1);
  } else if (minusButton) {
    changeServings(card, recipe, -1);
  }
}

function setupRecipesPage() {
  const params = new URLSearchParams(window.location.search);
  const regionFromLink = params.get("region");
  if (regionFromLink) {
    document.querySelector("#f-region").value = regionFromLink;
  }

  document.querySelector("#f-region").addEventListener("change", showRecipes);
  document.querySelector("#f-cat").addEventListener("change", showRecipes);
  document.querySelector("#f-fav").addEventListener("change", showRecipes);
  document.querySelector("#gallery").addEventListener("click", handleGalleryClick);
  document.querySelector(".filters").addEventListener("submit", function (event) {
    event.preventDefault();
  });

  showRecipes();
}

function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const message = document.querySelector("#form-msg");
  const values = {
    name: form.elements.fullname.value.trim(),
    email: form.elements.email.value.trim(),
    recipe: form.elements.recipe.value.trim(),
    region: form.elements.region.value,
    ingredients: form.elements.ingredients.value.trim(),
    steps: form.elements.steps.value.trim()
  };

  if (Object.values(values).includes("")) {
    message.className = "err";
    message.textContent = "Please fill in all required fields.";
  } else if (!form.elements.email.validity.valid) {
    message.className = "err";
    message.textContent = "Enter a valid email address.";
  } else {
    message.className = "ok";
    message.textContent = `Thank you, ${values.name}. I received your ${values.recipe} recipe.`;
    form.reset();
  }
}

function setupForm() {
  document.querySelector("#recipe-form").addEventListener("submit", handleFormSubmit);
}

function setupMenu() {
  const menuButton = document.querySelector(".menu-btn");
  const nav = document.querySelector("#nav");

  menuButton.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

setupMenu();
updateFavoriteCount();

if (document.querySelector("#gallery")) {
  setupRecipesPage();
}
if (document.querySelector("#recipe-form")) {
  setupForm();
}