const weeks = [
  {
    id: 1,
    title: "Viikko 1",
    meals: [
      {
        name: "Makaronilaatikko",
        ingredients:
          "jauheliha, makaroni, maito/kerma, kananmunat, sipuli, juustoraaste, suola, mustapippuri",
      },
      {
        name: "Uunilohi + perunat",
        ingredients:
          "lohi, peruna, sitruuna, tilli, voi/öljy, suola, mustapippuri",
      },
      {
        name: "Riisinuudeliwokki",
        ingredients:
          "riisinuudelit, kana/katkarapu/liha, paprika, porkkana, sipuli, soijakastike, valkosipuli, inkivääri, öljy, chili",
      },
      {
        name: "Hernekeitto",
        ingredients:
          "kuivat herneet tai valmiskeitto, kinkku/palvikinkku, sipuli, meirami, suola, sinappi",
      },
    ],
    shopping: {
      "Liha ja kala": [
        "Jauheliha",
        "Lohi",
        "Kana / katkarapu / naudanliha (wokki)",
        "Kinkku tai palvikinkku",
      ],
      "Kuiva-aineet": ["Makaroni", "Riisinuudelit", "Kuivat herneet", "Soijakastike"],
      Kasvikset: [
        "Peruna",
        "Sipuli",
        "Valkosipuli",
        "Porkkana",
        "Paprika",
        "Inkivääri",
        "Chili",
        "Sitruuna",
        "Tilli",
      ],
      Maitotuotteet: ["Maito tai kerma", "Juustoraaste"],
      Muut: ["Kananmunat", "Sinappi", "Öljy", "Suola", "Mustapippuri", "Meirami"],
    },
  },
  {
    id: 2,
    title: "Viikko 2",
    meals: [
      {
        name: "Lasagne",
        ingredients:
          "jauheliha, lasagnelevyt, tomaattimurska, sipuli, valkosipuli, juustoraaste, maito, voi, jauhot, oregano/basilika",
      },
      {
        name: "Lihapullat",
        ingredients:
          "jauheliha, kananmuna, korppujauho, sipuli, kerma/maito, suola, mustapippuri, maustepippuri, peruna tai pasta",
      },
      {
        name: "Hirvi-stroganoff",
        ingredients:
          "hirven paisti/suikale, sipuli, suolakurkku, tomaattipyree, lihaliemi, smetana/kerma, sinappi, paprika, peruna tai riisi",
      },
      {
        name: "Kasvissosekeitto",
        ingredients:
          "porkkana, bataatti, inkivääri, chili, kasvisliemi, kerma, sipuli, valkosipuli, korianteri, raejuusto",
      },
      {
        name: "Kana + riisi (kastike)",
        ingredients:
          "kanafilee, riisi, kerma/tomaattimurska, sipuli, valkosipuli, curry/paprika",
      },
    ],
    shopping: {
      Liha: ["Jauheliha", "Hirvenliha", "Kanafilee"],
      "Kuiva-aineet": ["Lasagnelevyt", "Riisi", "Korppujauho", "Jauhot", "Kasvisliemi / lihaliemi"],
      Kasvikset: ["Sipuli", "Valkosipuli", "Porkkana", "Bataatti", "Inkivääri", "Chili", "Korianteri"],
      Maitotuotteet: ["Maito", "Kerma", "Smetana", "Raejuusto", "Juustoraaste", "Voi"],
      Säilykkeet: ["Tomaattimurska", "Tomaattipyree", "Suolakurkku"],
      Muut: ["Kananmunat", "Sinappi", "Mausteet"],
    },
  },
  {
    id: 3,
    title: "Viikko 3",
    meals: [
      {
        name: "Makkarakastike + peruna",
        ingredients: "makkara, peruna, sipuli, tomaattimurska/kerma, paprika, lihaliemi",
      },
      {
        name: "Pasta (kana/kala/feta/liha)",
        ingredients:
          "pasta, valittu proteiini, kerma/tomaattikastike, sipuli, valkosipuli, juusto/feta",
      },
      {
        name: "Lihakeitto (kokoliha)",
        ingredients:
          "keittoliha, peruna, porkkana, lanttu, sipuli, purjo, laakerinlehti, kokonainen mustapippuri",
      },
      {
        name: "Tacot",
        ingredients:
          "tortillat/tacokuoret, jauheliha/kana, tacomauste, salaatti, tomaatti, juusto, salsa, kurkku, kermaviili",
      },
    ],
    shopping: {
      Liha: ["Makkara", "Keittoliha", "Jauheliha tai kana (tacot)", "Kana / lohi / liha (pasta)"],
      "Kuiva-aineet": ["Pasta", "Tortillat tai tacokuoret", "Tacomauste"],
      Kasvikset: [
        "Peruna",
        "Sipuli",
        "Valkosipuli",
        "Porkkana",
        "Lanttu",
        "Purjo",
        "Salaatti",
        "Tomaatti",
        "Kurkku",
      ],
      Maitotuotteet: ["Kerma", "Juusto tai feta", "Kermaviili"],
      Säilykkeet: ["Tomaattimurska", "Salsa"],
      Muut: ["Laakerinlehti", "Mustapippuri"],
    },
    recipeLink: {
      label: "Kylmasavulohipasta",
      url: "https://kotiliesi.fi/resepti/kylmasavulohipasta/",
    },
  },
  {
    id: 4,
    title: "Viikko 4",
    meals: [
      {
        name: "Pinaattikeitto",
        ingredients: "pinaatti, maito/kerma, jauhot, voi, sipuli, muskottipähkinä, kananmuna",
      },
      {
        name: "Kinkkukiusaus / Lohikiusaus",
        ingredients: "peruna, kinkku tai lohi, kerma, sipuli",
      },
      {
        name: "Uuniperunat täytteellä",
        ingredients:
          "peruna, kinkku/lohi, ranskankerma/tuorejuusto, sipuli, ruohosipuli; 30 min 225 astetta ja 40 min matala lämpö",
      },
      {
        name: "Tortellinivuoka",
        ingredients:
          "tortellini, jauheliha/tonnikala, tomaattikastike, mozzarella, sipuli, valkosipuli, sitruuna, basilika",
      },
    ],
    shopping: {
      "Liha ja kala": ["Kinkku", "Lohi", "Jauheliha tai tonnikala"],
      "Kuiva-aineet": ["Tortellini", "Jauhot"],
      Kasvikset: ["Peruna", "Sipuli", "Valkosipuli", "Sitruuna", "Ruohosipuli"],
      Maitotuotteet: ["Kerma", "Maito", "Voi", "Mozzarella", "Tuorejuusto tai ranskankerma"],
      Pakasteet: ["Pinaatti"],
      Muut: ["Kananmunat", "Basilika", "Muskottipähkinä"],
    },
  },
  {
    id: 5,
    title: "Viikko 5",
    meals: [
      {
        name: "Jauheliha–bataattipannu",
        ingredients: "jauheliha, bataatti, sipuli, paprika, valkosipuli",
      },
      {
        name: "Lihapata",
        ingredients:
          "naudanliha, porkkana, sipuli, tomaattimurska/lihaliemi, peruna, laakerinlehti, timjami",
      },
      {
        name: "Kalapuikot + perunamuusi/lohko + kermaviilikastike",
        ingredients: "kalapuikot, peruna, maito, voi, kermaviili, sitruuna, tilli",
      },
      {
        name: "Kanakeitto",
        ingredients: "kana, peruna, porkkana, sipuli, purjo, kanaliemi, persilja",
      },
    ],
    shopping: {
      "Liha ja kala": ["Jauheliha", "Naudanliha", "Kana", "Kalapuikot"],
      "Kuiva-aineet": ["Liemikuutiot"],
      Kasvikset: [
        "Peruna",
        "Bataatti",
        "Sipuli",
        "Valkosipuli",
        "Porkkana",
        "Paprika",
        "Purjo",
        "Sitruuna",
        "Tilli",
        "Persilja",
      ],
      Maitotuotteet: ["Maito", "Voi", "Kermaviili"],
      Säilykkeet: ["Tomaattimurska"],
      Muut: ["Laakerinlehti", "Timjami"],
    },
  },
  {
    id: 6,
    title: "Viikko 6",
    meals: [
      {
        name: "Kebab + soosi + riisi + jogurtti",
        ingredients:
          "kebabliha, riisi, kebabkastike, jogurtti, salaatti, tomaatti, kurkku, punasipuli",
      },
      {
        name: "Kookoskana",
        ingredients:
          "kana, kookosmaito, chili, paprika, sipuli, valkosipuli, inkivääri, lime, curry, riisi",
      },
      {
        name: "Jauhelihakastike + peruna",
        ingredients:
          "jauheliha, peruna, sipuli, tomaattimurska/kerma, valkosipuli, oregano",
      },
      {
        name: "Pulled pork + lohkoperunat",
        ingredients:
          "porsaan kassler, bbq-kastike, peruna, sipuli, valkosipuli, paprika, öljy",
      },
    ],
    shopping: {
      Liha: ["Kebabliha", "Kana", "Jauheliha", "Porsaan kassler"],
      "Kuiva-aineet": ["Riisi"],
      Kasvikset: [
        "Peruna",
        "Sipuli",
        "Valkosipuli",
        "Paprika",
        "Chili",
        "Inkivääri",
        "Lime",
        "Salaatti",
        "Tomaatti",
        "Kurkku",
        "Punasipuli",
      ],
      Maitotuotteet: ["Jogurtti", "Kerma (jos käytetään kastikkeessa)"],
      Säilykkeet: ["Tomaattimurska", "Kookosmaito", "BBQ-kastike", "Kebabkastike"],
      Muut: ["Öljy", "Curry", "Oregano"],
    },
  },
];

const weekButtons = document.querySelector("#week-buttons");
const weekTitle = document.querySelector("#week-title");
const mealsContainer = document.querySelector("#meals");
const shoppingListContainer = document.querySelector("#shopping-list");
const recipeLink = document.querySelector("#recipe-link");

let activeWeek = weeks[0];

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

function renderMeals() {
  mealsContainer.innerHTML = "";

  activeWeek.meals.forEach((meal) => {
    const article = document.createElement("article");
    article.className = "meal-card";

    const heading = document.createElement("h4");
    heading.textContent = meal.name;

    const paragraph = document.createElement("p");
    paragraph.className = "meal-meta";
    paragraph.textContent = meal.ingredients;

    article.append(heading, paragraph);
    mealsContainer.appendChild(article);
  });
}

function renderShoppingList() {
  shoppingListContainer.innerHTML = "";

  Object.entries(activeWeek.shopping).forEach(([category, items]) => {
    const section = document.createElement("section");
    section.className = "shopping-category";

    const heading = document.createElement("h4");
    heading.textContent = category;

    const list = document.createElement("ul");

    items.forEach((item, index) => {
      const key = `week-${activeWeek.id}-${category}-${index}`;
      const checked = localStorage.getItem(key) === "true";

      const listItem = document.createElement("li");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = checked;
      checkbox.addEventListener("change", () => {
        localStorage.setItem(key, checkbox.checked ? "true" : "false");
      });

      const label = document.createElement("label");
      label.textContent = item;

      listItem.append(checkbox, label);
      list.appendChild(listItem);
    });

    section.append(heading, list);
    shoppingListContainer.appendChild(section);
  });
}

function renderRecipeLink() {
  if (!activeWeek.recipeLink) {
    recipeLink.classList.add("hidden");
    recipeLink.removeAttribute("href");
    recipeLink.textContent = "";
    return;
  }

  recipeLink.classList.remove("hidden");
  recipeLink.href = activeWeek.recipeLink.url;
  recipeLink.textContent = `Avaa resepti: ${activeWeek.recipeLink.label}`;
}

function render() {
  weekTitle.textContent = activeWeek.title;
  renderWeekButtons();
  renderMeals();
  renderShoppingList();
  renderRecipeLink();
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}

render();
