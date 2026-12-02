// ---------- Data ----------
// ing: [amount for "base" servings, unit, ingredient]
const RECIPES = [
  { id:"ceviche", name:"Classic Ceviche", icon:"🐟", region:"Coast", cat:"Starter", time:"30 min", base:4,
    ing:[[600,"g","fresh white fish (sea bass or flounder)"],[12,"","limes, juice only"],[1,"","ají limo pepper, chopped"],[1,"","red onion, thinly sliced"],[2,"tbsp","chopped cilantro"],[2,"","cooked sweet potatoes"],[null,"","salt to taste"]],
    steps:["Cut the fish into cubes and season with salt and pepper.","Squeeze the limes and mix the juice with the fish and the ají limo.","Add the onion and cilantro.","Serve right away with sweet potato and corn. The fish should stay juicy."] },
  { id:"lomo", name:"Lomo Saltado", icon:"🥩", region:"Coast", cat:"Main dish", time:"35 min", base:4,
    ing:[[500,"g","beef tenderloin, cut into strips"],[1,"","red onion, in wedges"],[2,"","tomatoes, in wedges"],[1,"","ají amarillo, in strips"],[3,"tbsp","soy sauce"],[2,"tbsp","vinegar"],[500,"g","french fries"],[2,"cups","white rice"]],
    steps:["Heat a skillet over very high heat with oil.","Sear the beef in batches and set aside.","Stir-fry the onion, tomato, and ají.","Return the beef to the pan and add the soy sauce and vinegar.","Toss with the fries and serve with rice."] },
  { id:"aji", name:"Ají de Gallina", icon:"🍗", region:"Coast", cat:"Main dish", time:"60 min", base:4,
    ing:[[500,"g","chicken breast"],[4,"","ají amarillo peppers, seeds and veins removed"],[4,"slices","bread soaked in milk"],[1,"cup","evaporated milk"],[0.5,"cup","walnuts"],[1,"","onion, chopped"],[2,"cloves","garlic"],[50,"g","Parmesan cheese"]],
    steps:["Boil the chicken, shred it, and save the broth.","Blend the ají with the bread, milk, walnuts, and a little broth.","Sauté the onion and garlic, add the sauce, and cook for 10 minutes.","Stir in the chicken and the Parmesan.","Serve with rice, potatoes, and olives."] },
  { id:"causa", name:"Causa Limeña", icon:"🥔", region:"Coast", cat:"Starter", time:"45 min", base:6,
    ing:[[1,"kg","cooked yellow potatoes"],[4,"","limes, juice only"],[3,"tbsp","ají amarillo paste"],[300,"g","cooked shredded chicken"],[0.5,"cup","mayonnaise"],[2,"","avocados"],[3,"tbsp","oil"]],
    steps:["Mash the hot potatoes and knead with the lime juice, ají paste, and oil.","Mix the chicken with the mayonnaise.","Build layers: potato dough, avocado, chicken, and another layer of dough.","Chill for 30 minutes and serve cold."] },
  { id:"quinoa", name:"Quinoa Soup", icon:"🥣", region:"Andes", cat:"Soup", time:"40 min", base:4,
    ing:[[1,"cup","rinsed quinoa"],[2,"","potatoes, cubed"],[1,"","carrot, cubed"],[1,"","onion, chopped"],[1.5,"L","broth"],[null,"","huacatay or parsley to taste"]],
    steps:["Sauté the onion in a pot.","Add the broth and the quinoa.","After 15 minutes, add the potato and carrot.","Cook until everything is tender and finish with the herbs."] },
  { id:"juane", name:"Chicken Juane", icon:"🍃", region:"Amazon", cat:"Main dish", time:"90 min", base:6,
    ing:[[2,"cups","uncooked rice"],[500,"g","chicken pieces"],[4,"","hard-boiled egg yolks"],[8,"","olives"],[1,"tsp","palillo (turmeric)"],[6,"","bijao leaves"]],
    steps:["Cook the rice with the palillo until done.","Cook the chicken pieces until tender.","On each leaf, place rice, a piece of chicken, a yolk, and an olive.","Wrap, tie, and boil for 60 minutes."] }
];

// ---------- Utilities ----------
const $ = (s, r = document) => r.querySelector(s);
const FAV_KEY = "sabores-favorites";
const getFavs = () => { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; } };
const setFavs = f => { try { localStorage.setItem(FAV_KEY, JSON.stringify(f)); } catch {} };

function fmt(n) {
  const r = Math.round(n * 4) / 4;           // round to quarters
  const whole = Math.floor(r), frac = r - whole;
  const f = {0.25:"¼",0.5:"½",0.75:"¾"}[frac] || "";
  return `${whole || !f ? whole : ""}${f}`;
}
function ingredientList(r, servings) {
  return r.ing.map(([q, u, n]) =>
    `<li>${q === null ? "" : `<strong>${fmt(q * servings / r.base)}</strong> `}${u ? `${u} ` : ""}${n}</li>`
  ).join("");
}

// ---------- Mobile menu and favorites count ----------
const btn = $(".menu-btn");
btn?.addEventListener("click", () => {
  const open = $("#nav").classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
function updateFavCount() {
  const el = $("#fav-count"), n = getFavs().length;
  if (el) el.textContent = n ? `You have ${n} favorite recipe${n > 1 ? "s" : ""}.` : "";
}
updateFavCount();

// ---------- Recipes page ----------
const gallery = $("#gallery");
if (gallery) {
  const params = new URLSearchParams(location.search);
  if (params.get("region")) $("#f-region").value = params.get("region");

  function render() {
    const region = $("#f-region").value, cat = $("#f-cat").value, onlyFav = $("#f-fav").checked;
    const favs = getFavs();
    const list = RECIPES.filter(r =>
      (!region || r.region === region) && (!cat || r.cat === cat) && (!onlyFav || favs.includes(r.id)));

    gallery.innerHTML = list.map(r => `
      <article class="card ${r.region}" data-id="${r.id}" data-servings="${r.base}">
        <div class="card-top" aria-hidden="true">${r.icon}</div>
        <div class="card-body">
          <button class="fav" aria-pressed="${favs.includes(r.id)}" aria-label="Mark ${r.name} as a favorite">
            ${favs.includes(r.id) ? "♥ Favorite" : "♡ Favorite"}</button>
          <h2>${r.name}</h2>
          <p class="meta">${r.region} | ${r.cat} | ${r.time}</p>
          <details>
            <summary>View recipe</summary>
            <div class="servings">
              <button class="minus" aria-label="Fewer servings">−</button>
              <span><output>${r.base}</output> servings</span>
              <button class="plus" aria-label="More servings">+</button>
            </div>
            <h3>Ingredients</h3>
            <ul class="ing">${ingredientList(r, r.base)}</ul>
            <h3>Preparation</h3>
            <ol class="steps">${r.steps.map(s => `<li>${s}</li>`).join("")}</ol>
            <p class="meta">Total time: ${r.time}</p>
          </details>
        </div>
      </article>`).join("");

    $("#count").textContent = `${list.length} recipe${list.length !== 1 ? "s" : ""}`;
    $("#empty").hidden = list.length > 0;
  }

  ["#f-region", "#f-cat", "#f-fav"].forEach(s => $(s).addEventListener("change", render));

  // Delegated events: favorites and servings
  gallery.addEventListener("click", e => {
    const card = e.target.closest(".card");
    if (!card) return;
    const r = RECIPES.find(x => x.id === card.dataset.id);

    if (e.target.closest(".fav")) {
      let favs = getFavs();
      favs = favs.includes(r.id) ? favs.filter(x => x !== r.id) : [...favs, r.id];
      setFavs(favs); updateFavCount(); render();
      return;
    }
    const plus = e.target.closest(".plus"), minus = e.target.closest(".minus");
    if (plus || minus) {
      let n = Number(card.dataset.servings) + (plus ? 1 : -1);
      n = Math.min(20, Math.max(1, n));
      card.dataset.servings = n;
      $("output", card).textContent = n;
      $(".ing", card).innerHTML = ingredientList(r, n);
    }
  });
  render();
}

// ---------- Share-a-recipe form ----------
const form = $("#recipe-form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const msg = $("#form-msg");
    const bad = [...form.elements].find(el => el.required && !el.value.trim());
    if (bad) { msg.className = "err"; msg.textContent = "Please fill in all required fields."; bad.focus(); return; }
    if (!form.email.validity.valid) { msg.className = "err"; msg.textContent = "Enter a valid email address."; form.email.focus(); return; }
    // A form service such as Formspree could receive the data here.
    msg.className = "ok";
    msg.textContent = `Thank you, ${form.fullname.value.trim()}. I received your ${form.recipe.value.trim()} recipe.`;
    form.reset();
  });
}
