const weeks = window.weekMenuData || [];

const weekButtons = document.querySelector("#week-buttons");
const weekTitle = document.querySelector("#week-title");
const mealsContainer = document.querySelector("#meals");
const shoppingListContainer = document.querySelector("#shopping-list");
const recipeLink = document.querySelector("#recipe-link");
const mealModal = document.querySelector("#meal-modal");
const closeModalButton = document.querySelector("#close-modal");
const modalTitle = document.querySelector("#modal-title");
const modalTags = document.querySelector("#modal-tags");
const modalDetails = document.querySelector("#modal-details");
const modalMacros = document.querySelector("#modal-macros");
const modalIngredients = document.querySelector("#modal-ingredients");
const modalSteps = document.querySelector("#modal-steps");
const modalRecipeEmpty = document.querySelector("#modal-recipe-empty");
const modalRecipeLink = document.querySelector("#modal-recipe-link");
const lightModal = document.querySelector("#light-modal");
const closeLightModalButton = document.querySelector("#close-light-modal");
const lightModalTitle = document.querySelector("#light-modal-title");
const lightModalSummary = document.querySelector("#light-modal-summary");
const openGuideButton = document.querySelector("#open-guide");
const guideModal = document.querySelector("#guide-modal");
const closeGuideModalButton = document.querySelector("#close-guide-modal");
const nutritionData = window.mealNutritionData || { ingredients: {}, unitWeights: {} };

const shoppingOrder = [
  "Kasvikset",
  "Kuiva-aineet",
  "Liha ja kala",
  "Maitotuotteet",
  "Muut",
];

const shoppingCaps = {
  Peruna: { amount: 1.5, unit: "kg" },
  Tomaatti: { amount: 8, unit: "kpl" },
};

const shoppingCategoryLabels = {
  Kasvikset: "Kasvikset",
  "Kuiva-aineet": "Kuiva-aineet",
  "Liha ja kala": "Liha ja kala",
  Maitotuotteet: "Maitotuotteet",
  Muut: "Muut ruokatuotteet",
};

let activeWeek = weeks[0];

function formatAmount(amount, unit) {
  if (typeof amount !== "number") {
    return unit ? `${amount} ${unit}` : `${amount}`;
  }

  const formatted = Number.isInteger(amount)
    ? String(amount)
    : amount.toLocaleString("fi-FI", { maximumFractionDigits: 2 });

  return unit ? `${formatted} ${unit}` : formatted;
}

function getIngredientUnitWeight(ingredient) {
  const unitWeights = nutritionData.unitWeights || {};

  if (ingredient.unit === "g" || ingredient.unit === "kg" || ingredient.unit === "l") {
    return unitWeights[ingredient.unit];
  }

  const bucket = unitWeights[ingredient.unit];
  if (typeof bucket === "number") {
    return bucket;
  }

  return bucket?.[ingredient.name] || null;
}

function estimateIngredientGrams(ingredient) {
  if (ingredient.unit === "g") {
    return ingredient.amount;
  }

  if (ingredient.unit === "kg") {
    return ingredient.amount * 1000;
  }

  if (ingredient.unit === "l") {
    return ingredient.amount * 1000;
  }

  const unitWeight = getIngredientUnitWeight(ingredient);
  if (!unitWeight) {
    return 0;
  }

  return ingredient.amount * unitWeight;
}

function calculateMealMacros(meal) {
  const totals = {
    fat: 0,
    carbohydrate: 0,
    protein: 0,
    grams: 0,
  };

  meal.ingredients.forEach((ingredient) => {
    const nutrient = nutritionData.ingredients?.[ingredient.name];
    const grams = estimateIngredientGrams(ingredient);

    if (!nutrient || !grams) {
      return;
    }

    totals.fat += (grams * nutrient.fat) / 100;
    totals.carbohydrate += (grams * nutrient.carbs) / 100;
    totals.protein += (grams * nutrient.protein) / 100;
    totals.grams += grams;
  });

  if (!totals.grams) {
    return null;
  }

  return {
    fat: (totals.fat / totals.grams) * 100,
    carbohydrate: (totals.carbohydrate / totals.grams) * 100,
    protein: (totals.protein / totals.grams) * 100,
  };
}

function formatMacroLine(meal) {
  const macros = calculateMealMacros(meal);
  if (!macros) {
    return "Makrotieto lisätään myöhemmin";
  }

  return `Rasva ${macros.fat.toFixed(1)} g  Hiilarit ${macros.carbohydrate.toFixed(1)} g  Proteiini ${macros.protein.toFixed(1)} g`;
}

function getWeekEntries(week) {
  const extras = (week.weeklyExtras || []).map((item) => ({ ...item, isExtra: true }));
  return [...week.meals, ...extras];
}

function getMealKey(name) {
  return name.toLowerCase().replaceAll(/[^a-z0-9åäö]+/gi, "-");
}

function createPlateSvg(illustration, size = 112) {
  const kind = illustration?.kind || "plate";
  const colors = illustration?.colors || ["#d7a264", "#f0d8b6", "#7e5539"];

  const garnishByKind = {
    casserole: `
      <rect x="28" y="40" width="72" height="34" rx="10" fill="${colors[0]}" />
      <rect x="34" y="34" width="60" height="12" rx="6" fill="${colors[1]}" />
      <circle cx="82" cy="56" r="6" fill="${colors[2]}" />
    `,
    fish: `
      <ellipse cx="64" cy="58" rx="34" ry="18" fill="${colors[0]}" />
      <path d="M34 58c-10-8-10-20 0-28 12 10 12 18 0 28z" fill="${colors[1]}" />
      <circle cx="82" cy="44" r="5" fill="${colors[2]}" />
    `,
    wok: `
      <rect x="32" y="42" width="18" height="28" rx="9" fill="${colors[0]}" />
      <rect x="54" y="34" width="18" height="36" rx="9" fill="${colors[1]}" />
      <rect x="76" y="40" width="16" height="28" rx="8" fill="${colors[2]}" />
      <path d="M30 78h66" stroke="#8d451e" stroke-width="6" stroke-linecap="round" />
    `,
    soup: `
      <circle cx="64" cy="58" r="26" fill="${colors[0]}" />
      <circle cx="50" cy="50" r="7" fill="${colors[1]}" />
      <circle cx="74" cy="64" r="8" fill="${colors[2]}" />
    `,
    "green-soup": `
      <circle cx="64" cy="58" r="26" fill="${colors[0]}" />
      <ellipse cx="48" cy="50" rx="10" ry="8" fill="${colors[1]}" />
      <ellipse cx="76" cy="66" rx="12" ry="9" fill="${colors[2]}" />
    `,
    pasta: `
      <path d="M38 48c8-12 18-10 24 0s16 12 28 2" stroke="${colors[0]}" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M34 62c12-8 20-6 28 2s18 12 34 2" stroke="${colors[1]}" stroke-width="10" fill="none" stroke-linecap="round"/>
      <circle cx="86" cy="46" r="6" fill="${colors[2]}" />
    `,
    meatballs: `
      <circle cx="46" cy="52" r="11" fill="${colors[0]}" />
      <circle cx="66" cy="60" r="11" fill="${colors[1]}" />
      <circle cx="84" cy="48" r="11" fill="${colors[2]}" />
    `,
    stew: `
      <ellipse cx="48" cy="58" rx="14" ry="12" fill="${colors[0]}" />
      <ellipse cx="66" cy="50" rx="14" ry="12" fill="${colors[1]}" />
      <ellipse cx="82" cy="62" rx="13" ry="11" fill="${colors[2]}" />
    `,
    taco: `
      <path d="M32 68c2-18 14-30 32-30s30 12 32 30H32z" fill="${colors[0]}" />
      <path d="M40 64c10-10 38-10 48 0" stroke="${colors[1]}" stroke-width="8" stroke-linecap="round"/>
      <path d="M42 54c12 6 28 6 40 0" stroke="${colors[2]}" stroke-width="8" stroke-linecap="round"/>
    `,
    "baked-potato": `
      <ellipse cx="64" cy="62" rx="34" ry="22" fill="${colors[0]}" />
      <path d="M40 56c8-16 40-16 48 0" stroke="${colors[1]}" stroke-width="10" stroke-linecap="round" />
      <path d="M52 50c10 8 14 8 24 0" stroke="${colors[2]}" stroke-width="6" stroke-linecap="round" />
    `,
    pan: `
      <circle cx="64" cy="56" r="24" fill="${colors[0]}" />
      <circle cx="52" cy="48" r="8" fill="${colors[1]}" />
      <circle cx="74" cy="62" r="8" fill="${colors[2]}" />
      <rect x="82" y="70" width="18" height="8" rx="4" fill="#7d553f" />
    `,
    kebab: `
      <rect x="34" y="42" width="56" height="26" rx="13" fill="${colors[0]}" />
      <path d="M38 48h48" stroke="${colors[1]}" stroke-width="8" stroke-linecap="round" />
      <circle cx="48" cy="74" r="8" fill="${colors[2]}" />
      <circle cx="68" cy="74" r="8" fill="#78b25b" />
    `,
    curry: `
      <circle cx="64" cy="56" r="24" fill="${colors[0]}" />
      <path d="M80 68c-8 6-20 8-32 4" stroke="${colors[1]}" stroke-width="10" stroke-linecap="round" />
      <circle cx="46" cy="72" r="8" fill="${colors[2]}" />
    `,
    salad: `
      <path d="M34 70c0-18 12-30 30-30s30 12 30 30H34z" fill="#efe2cd" />
      <circle cx="46" cy="56" r="10" fill="${colors[0]}" />
      <circle cx="64" cy="48" r="10" fill="${colors[1]}" />
      <circle cx="80" cy="58" r="10" fill="${colors[2]}" />
    `,
    plate: `
      <circle cx="64" cy="58" r="22" fill="${colors[0]}" />
      <circle cx="78" cy="48" r="8" fill="${colors[1]}" />
      <circle cx="48" cy="68" r="8" fill="${colors[2]}" />
    `,
  };

  const garnish = garnishByKind[kind] || garnishByKind.plate;

  return `
    <svg viewBox="0 0 128 128" width="${size}" height="${size}" aria-hidden="true">
      <defs>
        <linearGradient id="plateShade-${kind}-${size}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffdf9" />
          <stop offset="100%" stop-color="#f2e2cb" />
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="52" fill="url(#plateShade-${kind}-${size})" />
      <circle cx="64" cy="64" r="44" fill="#fffaf2" stroke="#e6ccb0" stroke-width="4" />
      ${garnish}
    </svg>
  `;
}

function createCategorySvg(category, size = 56) {
  const icons = {
    Kasvikset: `
      <circle cx="18" cy="46" r="10" fill="#e0f0ba"/>
      <circle cx="46" cy="38" r="13" fill="#ef5a49"/>
      <rect x="26" y="30" width="18" height="12" rx="6" fill="#7dcf5b"/>
      <path d="M42 22c5-6 11-6 16 0" stroke="#5a9d3d" stroke-width="4" stroke-linecap="round"/>
      <path d="M12 24c8-10 22-10 30 0" stroke="#57b33d" stroke-width="10" stroke-linecap="round"/>
      <path d="M60 16c-4-6-12-6-16 0" stroke="#8cc63d" stroke-width="8" stroke-linecap="round"/>
    `,
    "Kuiva-aineet": `
      <rect x="10" y="18" width="18" height="30" rx="4" fill="#ead3a9"/>
      <rect x="30" y="14" width="22" height="34" rx="4" fill="#f2ca69"/>
      <rect x="46" y="24" width="16" height="24" rx="4" fill="#d9edf7"/>
      <rect x="12" y="26" width="14" height="8" rx="3" fill="#ffffff"/>
      <path d="M34 24h14" stroke="#b85b2b" stroke-width="4" stroke-linecap="round"/>
      <circle cx="26" cy="50" r="2" fill="#c9a56a"/>
      <circle cx="32" cy="52" r="2" fill="#c9a56a"/>
      <circle cx="38" cy="50" r="2" fill="#c9a56a"/>
    `,
    "Liha ja kala": `
      <ellipse cx="44" cy="38" rx="18" ry="11" fill="#b7dbeb"/>
      <path d="M26 38c-6-7-6-15 0-22 8 7 8 15 0 22z" fill="#f08f77"/>
      <circle cx="38" cy="36" r="2" fill="#432116"/>
      <ellipse cx="22" cy="22" rx="16" ry="10" fill="#f08978"/>
    `,
    Maitotuotteet: `
      <rect x="10" y="12" width="18" height="34" rx="3" fill="#7ccaf0"/>
      <rect x="10" y="24" width="18" height="14" rx="2" fill="#ffffff"/>
      <rect x="30" y="20" width="18" height="18" rx="4" fill="#f3cf5a"/>
      <rect x="22" y="40" width="20" height="10" rx="3" fill="#f8dc75"/>
      <rect x="46" y="24" width="14" height="18" rx="4" fill="#f4b9cb"/>
    `,
    Muut: `
      <rect x="12" y="16" width="16" height="26" rx="4" fill="#d65a46"/>
      <rect x="30" y="14" width="14" height="30" rx="4" fill="#e9cf73"/>
      <rect x="46" y="20" width="14" height="22" rx="4" fill="#7db27f"/>
      <circle cx="20" cy="48" r="5" fill="#f2d3a9"/>
      <circle cx="36" cy="48" r="5" fill="#f2d3a9"/>
      <circle cx="52" cy="48" r="5" fill="#f2d3a9"/>
    `,
  };

  return `
    <svg viewBox="0 0 72 72" width="${size}" height="${size}" aria-hidden="true">
      <circle cx="36" cy="36" r="32" fill="#fff8ef"/>
      ${icons[category] || icons.Muut}
    </svg>
  `;
}

function buildShoppingData(week) {
  const grouped = new Map();

  getWeekEntries(week).forEach((entry) => {
    entry.ingredients.forEach((ingredient) => {
      const category = ingredient.category;
      const name = ingredient.name;

      if (!grouped.has(category)) {
        grouped.set(category, new Map());
      }

      const categoryMap = grouped.get(category);
      const existing = categoryMap.get(name);

      if (existing && existing.unit === ingredient.unit) {
        existing.amount += ingredient.amount;
        existing.meals.push(entry);
      } else if (existing) {
        existing.extraAmounts.push(`${formatAmount(ingredient.amount, ingredient.unit)}`);
        existing.meals.push(entry);
      } else {
        categoryMap.set(name, {
          name,
          amount: ingredient.amount,
          unit: ingredient.unit,
          meals: [entry],
          extraAmounts: [],
        });
      }
    });
  });

  return shoppingOrder
    .filter((category) => grouped.has(category))
    .map((category) => ({
      category,
      items: Array.from(grouped.get(category).values())
        .map((item) => {
          const cap = shoppingCaps[item.name];

          if (cap && cap.unit === item.unit && item.amount > cap.amount) {
            return {
              ...item,
              amount: cap.amount,
            };
          }

          return item;
        })
        .sort((a, b) => a.name.localeCompare(b.name, "fi")),
    }));
}

function renderWeekButtons() {
  weekButtons.innerHTML = "";

  weeks.forEach((week) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `week-button${week.id === activeWeek.id ? " active" : ""}`;
    button.textContent = week.title;
    button.addEventListener("click", () => {
      activeWeek = week;
      render();
    });
    weekButtons.appendChild(button);
  });
}

function createMealCard(meal) {
  const card = document.createElement("article");
  card.className = "meal-card";
  if (meal.hasLightVersion) {
    card.classList.add("has-corner-note");
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "meal-button";
  button.setAttribute("aria-label", `Avaa ruoka ${meal.name}`);
  button.addEventListener("click", () => openMealModal(meal));

  const illustration = document.createElement("div");
  illustration.className = "meal-illustration";
  illustration.innerHTML = createPlateSvg(meal.illustration);

  const content = document.createElement("div");
  content.className = "meal-copy";

  const heading = document.createElement("h4");
  heading.textContent = meal.name;

  const paragraph = document.createElement("p");
  paragraph.className = "meal-meta";
  paragraph.textContent = `${meal.ingredients.length} raaka-ainetta`;

  const macroLine = document.createElement("p");
  macroLine.className = "meal-macros";
  macroLine.textContent = formatMacroLine(meal);

  if (meal.hasLightVersion) {
    const corner = document.createElement("button");
    corner.type = "button";
    corner.className = "meal-corner-note";
    corner.textContent = "Kevytversio";
    corner.setAttribute("aria-label", `Avaa kevytversio ruoalle ${meal.name}`);
    corner.addEventListener("click", (event) => {
      event.stopPropagation();
      openLightModal(meal);
    });
    card.appendChild(corner);
  }

  content.append(heading, paragraph, macroLine);
  button.append(illustration, content);

  card.appendChild(button);

  return card;
}

function renderMeals() {
  mealsContainer.innerHTML = "";
  activeWeek.meals.forEach((meal) => {
    mealsContainer.appendChild(createMealCard(meal));
  });
}

function renderShoppingList() {
  shoppingListContainer.innerHTML = "";
  const shoppingData = buildShoppingData(activeWeek);

  shoppingData.forEach(({ category, items }, categoryIndex) => {
    const section = document.createElement("details");
    section.className = "shopping-category";
    section.open = categoryIndex === 0;

    const summary = document.createElement("summary");
    summary.className = "shopping-summary";
    const summaryIcon = document.createElement("div");
    summaryIcon.className = "shopping-summary-icon";
    summaryIcon.innerHTML = createCategorySvg(category);

    const summaryText = document.createElement("div");
    summaryText.className = "shopping-summary-text";
    summaryText.textContent = `${shoppingCategoryLabels[category] || category} (${items.length})`;

    summary.append(summaryIcon, summaryText);

    const list = document.createElement("ul");
    list.className = "shopping-items";

    items.forEach((item, index) => {
      const cartKey = `week-${activeWeek.id}-${category}-${index}-cart`;
      const pantryKey = `week-${activeWeek.id}-${category}-${index}-pantry`;
      const inCart = localStorage.getItem(cartKey) === "true";
      const inPantry = localStorage.getItem(pantryKey) === "true";

      const listItem = document.createElement("li");
      listItem.className = "shopping-item";
      if (inPantry) {
        listItem.classList.add("is-complete");
      }

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "shopping-check";
      checkbox.checked = inCart;
      checkbox.setAttribute("aria-label", `Merkitse kerätyksi: ${item.name}`);
      checkbox.addEventListener("change", () => {
        listItem.classList.toggle("is-in-cart", checkbox.checked);
        localStorage.setItem(cartKey, checkbox.checked ? "true" : "false");
      });

      if (inCart) {
        listItem.classList.add("is-in-cart");
      }

      const content = document.createElement("div");
      content.className = "shopping-item-content";

      const topRow = document.createElement("div");
      topRow.className = "shopping-item-toprow";

      const title = document.createElement("div");
      title.className = "shopping-item-title";
      const extra = item.extraAmounts.length ? ` + ${item.extraAmounts.join(" + ")}` : "";
      title.textContent = `${item.name} - ${formatAmount(item.amount, item.unit)}${extra}`;

      const thumbs = document.createElement("div");
      thumbs.className = "ingredient-meals ingredient-meals-inline";
      const uniqueMeals = Array.from(
        new Map(item.meals.map((meal) => [getMealKey(meal.name), meal])).values()
      );

      uniqueMeals.forEach((meal) => {
        const thumb = document.createElement("button");
        thumb.type = "button";
        thumb.className = "ingredient-thumb";
        thumb.title = meal.name;
        thumb.setAttribute("aria-label", `Avaa ruoka ${meal.name}`);
        thumb.innerHTML = createPlateSvg(meal.illustration, 28);
        thumb.addEventListener("click", () => openMealModal(meal));
        thumbs.appendChild(thumb);
      });

      const toggleButton = document.createElement("button");
      toggleButton.type = "button";
      toggleButton.className = `shopping-toggle${inPantry ? " active" : ""}`;
      toggleButton.setAttribute(
        "aria-label",
        inPantry ? "Merkitse ostettavaksi" : "Merkitse jo kaapissa olevaksi"
      );
      toggleButton.textContent = "✕";
      toggleButton.addEventListener("click", () => {
        const nextState = !listItem.classList.contains("is-complete");
        listItem.classList.toggle("is-complete", nextState);
        toggleButton.classList.toggle("active", nextState);
        checkbox.checked = nextState ? false : checkbox.checked;
        checkbox.disabled = nextState;
        listItem.classList.toggle("cart-hidden", nextState);
        if (nextState) {
          listItem.classList.remove("is-in-cart");
          localStorage.setItem(cartKey, "false");
        }
        localStorage.setItem(pantryKey, nextState ? "true" : "false");
      });

      checkbox.disabled = inPantry;
      if (inPantry) {
        listItem.classList.add("cart-hidden");
      }

      topRow.append(title, thumbs, toggleButton);
      content.append(topRow);
      listItem.append(checkbox, content);
      list.appendChild(listItem);
    });

    section.append(summary, list);
    shoppingListContainer.appendChild(section);
  });
}

function openMealModal(meal) {
  modalTitle.textContent = meal.name;
  modalDetails.textContent = meal.details || "Viikon yhteiset ainekset.";
  modalMacros.textContent = formatMacroLine(meal);
  modalTags.innerHTML = "";
  modalIngredients.innerHTML = "";
  modalSteps.innerHTML = "";

  if (meal.isExtra) {
    const tag = document.createElement("span");
    tag.className = "modal-tag";
    tag.textContent = "Viikon yhteinen";
    modalTags.appendChild(tag);
  }

  if (meal.readyMade) {
    const tag = document.createElement("span");
    tag.className = "modal-tag";
    tag.textContent = "Valmisruoka";
    modalTags.appendChild(tag);
  }

  if (meal.hasLightVersion) {
    const tag = document.createElement("span");
    tag.className = "modal-tag";
    tag.textContent = "Kevytversio saatavilla";
    modalTags.appendChild(tag);
  }

  meal.ingredients.forEach((ingredient) => {
    const item = document.createElement("li");
    item.textContent = `${ingredient.name} - ${formatAmount(ingredient.amount, ingredient.unit)}`;
    modalIngredients.appendChild(item);
  });

  const instructions = meal.recipe?.instructions || [];
  const hasInstructions = instructions.length > 0;

  modalRecipeEmpty.hidden = hasInstructions;
  instructions.forEach((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    modalSteps.appendChild(item);
  });

  if (meal.recipe?.sourceUrl) {
    modalRecipeLink.href = meal.recipe.sourceUrl;
    modalRecipeLink.textContent = meal.recipe.sourceName
      ? `Avaa lähde: ${meal.recipe.sourceName}`
      : "Avaa reseptilähde";
    modalRecipeLink.classList.remove("hidden");
  } else {
    modalRecipeLink.classList.add("hidden");
    modalRecipeLink.removeAttribute("href");
  }

  mealModal.showModal();
}

function openLightModal(meal) {
  if (!meal.hasLightVersion || !meal.lightVersion) {
    return;
  }

  lightModalTitle.textContent = `${meal.name} - kevytversio`;
  lightModalSummary.textContent = meal.lightVersion.summary;
  lightModal.showModal();
}

function renderRecipeLink() {
  recipeLink.classList.add("hidden");
  recipeLink.removeAttribute("href");
  recipeLink.textContent = "";
}

function render() {
  if (!activeWeek) {
    weekTitle.textContent = "Ruokalista puuttuu";
    mealsContainer.innerHTML =
      '<article class="meal-card"><h4>Ei viikkoja vielä</h4><p class="meal-meta">Lisää viikot tiedostoon ruokalista-data.js.</p></article>';
    shoppingListContainer.innerHTML = "";
    renderRecipeLink();
    return;
  }

  weekTitle.textContent = activeWeek.title;
  renderWeekButtons();
  renderMeals();
  renderShoppingList();
  renderRecipeLink();
}

closeModalButton.addEventListener("click", () => {
  mealModal.close();
});

closeLightModalButton.addEventListener("click", () => {
  lightModal.close();
});

openGuideButton.addEventListener("click", () => {
  guideModal.showModal();
});

closeGuideModalButton.addEventListener("click", () => {
  guideModal.close();
});

mealModal.addEventListener("click", (event) => {
  const rect = mealModal.getBoundingClientRect();
  const clickedBackdrop =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (clickedBackdrop) {
    mealModal.close();
  }
});

lightModal.addEventListener("click", (event) => {
  const rect = lightModal.getBoundingClientRect();
  const clickedBackdrop =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (clickedBackdrop) {
    lightModal.close();
  }
});

guideModal.addEventListener("click", (event) => {
  const rect = guideModal.getBoundingClientRect();
  const clickedBackdrop =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (clickedBackdrop) {
    guideModal.close();
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}

render();
