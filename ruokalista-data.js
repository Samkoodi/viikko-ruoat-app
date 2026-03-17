// Muokkaa viikkojen ruoat, reseptit ja raaka-aineet tähän tiedostoon.
// Kauppalista lasketaan automaattisesti näiden tietojen perusteella.
window.weekMenuData = [
  {
    id: 1,
    title: "Viikko 1",
    weeklyExtras: [
      {
        name: "Viikon salaatit",
        illustration: { kind: "salad", colors: ["#6fa85a", "#c43d3d", "#f4cb58"] },
        ingredients: [
          { name: "Jääsalaatti", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Kurkku", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaatti", amount: 8, unit: "kpl", category: "Kasvikset" },
        ],
      },
    ],
    meals: [
      {
        name: "Makaronilaatikko",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Vaihda 10 % jauhelihaan, vähärasvaiseen maitoon ja pienempään määrään juustoraastetta.",
        },
        illustration: { kind: "casserole", colors: ["#d58a4a", "#f0d18b", "#7c4d2d"] },
        details:
          "Klassinen makaronilaatikko jauhelihasta, makaronista ja munamaidosta.",
        ingredients: [
          { name: "Jauheliha", amount: 400, unit: "g", category: "Liha ja kala" },
          { name: "Makaroni", amount: 400, unit: "g", category: "Kuiva-aineet" },
          { name: "Maito", amount: 6, unit: "dl", category: "Maitotuotteet" },
          { name: "Kananmunat", amount: 2, unit: "kpl", category: "Muut" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Juustoraaste", amount: 150, unit: "g", category: "Maitotuotteet" },
          { name: "Suola", amount: 1, unit: "tl", category: "Muut" },
          { name: "Mustapippuri", amount: 0.5, unit: "tl", category: "Muut" },
        ],
        recipe: {
          sourceName: "Valio",
          sourceUrl: "https://www.valio.fi/reseptit/makaronilaatikko/",
          instructions: [
            "Keitä makaronit kypsiksi suolatussa vedessä ja valuta.",
            "Paista jauheliha ja sipuli pannulla.",
            "Sekoita maito, kananmunat ja mausteet munamaidoksi.",
            "Yhdistä kaikki vuokaan, ripottele juustoraaste päälle ja kypsennä uunissa.",
          ],
        },
      },
      {
        name: "Uunilohi + perunat",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Käytä voin sijasta vain vähän öljyä ja tarjoa perunoiden rinnalla enemmän salaattia.",
        },
        illustration: { kind: "fish", colors: ["#f08b72", "#7fc0d8", "#5f8e4e"] },
        details:
          "Uunissa kypsennetty lohi, tilli-sitruunamausteet ja keitetyt perunat.",
        ingredients: [
          { name: "Lohi", amount: 600, unit: "g", category: "Liha ja kala" },
          { name: "Peruna", amount: 1.2, unit: "kg", category: "Kasvikset" },
          { name: "Sitruuna", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Tilli", amount: 1, unit: "ruukku", category: "Kasvikset" },
          { name: "Voi", amount: 25, unit: "g", category: "Maitotuotteet" },
          { name: "Suola", amount: 1, unit: "tl", category: "Muut" },
          { name: "Mustapippuri", amount: 0.5, unit: "tl", category: "Muut" },
        ],
        recipe: {
          sourceName: "Valio",
          sourceUrl: "https://www.valio.fi/reseptit/uunilohi/",
          instructions: [
            "Aseta lohi uunivuokaan ja mausta suolalla, pippurilla, tillillä ja sitruunalla.",
            "Lisää hieman voita päälle.",
            "Kypsennä uunissa meheväksi.",
            "Tarjoile keitettyjen perunoiden kanssa.",
          ],
        },
      },
      {
        name: "Riisinuudeliwokki",
        illustration: { kind: "wok", colors: ["#df6a35", "#74a84a", "#f5d36b"] },
        details:
          "Nopea wokki riisinuudeleista, kasviksista ja valitusta proteiinista.",
        ingredients: [
          { name: "Riisinuudelit", amount: 250, unit: "g", category: "Kuiva-aineet" },
          { name: "Kana", amount: 400, unit: "g", category: "Liha ja kala" },
          { name: "Paprika", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Porkkana", amount: 3, unit: "kpl", category: "Kasvikset" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Soijakastike", amount: 0.75, unit: "dl", category: "Kuiva-aineet" },
          { name: "Valkosipuli", amount: 2, unit: "kynttä", category: "Kasvikset" },
          { name: "Inkivääri", amount: 40, unit: "g", category: "Kasvikset" },
          { name: "Öljy", amount: 2, unit: "rkl", category: "Muut" },
          { name: "Chili", amount: 1, unit: "kpl", category: "Kasvikset" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Keitä tai liota riisinuudelit pakkauksen mukaan.",
            "Paista kana öljyssä nopeasti kuumalla pannulla.",
            "Lisää kasvikset, valkosipuli ja inkivääri, wokkaa napakoiksi.",
            "Sekoita joukkoon nuudelit ja soijakastike.",
          ],
        },
      },
      {
        name: "Hernekeitto + kinkkusuikaleet",
        illustration: { kind: "soup", colors: ["#a6b255", "#d7ddb2", "#b86f54"] },
        details:
          "Valmis hernekeitto lämmitetään ja viimeistellään kinkkusuikaleilla.",
        readyMade: true,
        ingredients: [
          { name: "Valmis hernekeitto", amount: 2, unit: "prk", category: "Muut" },
          { name: "Kinkkusuikaleet", amount: 200, unit: "g", category: "Liha ja kala" },
          { name: "Sinappi", amount: 1, unit: "prk", category: "Muut" },
        ],
        recipe: {
          sourceName: "Pakkauksen ohje",
          sourceUrl: "",
          instructions: [
            "Lämmitä valmis hernekeitto kattilassa.",
            "Lisää kinkkusuikaleet joukkoon.",
            "Tarjoile sinapin kanssa.",
          ],
        },
      },
    ],
  },
  {
    id: 2,
    title: "Viikko 2",
    weeklyExtras: [
      {
        name: "Viikon salaatit",
        illustration: { kind: "salad", colors: ["#6fa85a", "#c43d3d", "#f4cb58"] },
        ingredients: [
          { name: "Jääsalaatti", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Kurkku", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaatti", amount: 8, unit: "kpl", category: "Kasvikset" },
        ],
      },
    ],
    meals: [
      {
        name: "Lasagne",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Käytä vähärasvaista jauhelihaa, kevyempää valkokastiketta ja maltillisempi määrä juustoa.",
        },
        illustration: { kind: "casserole", colors: ["#bf5a36", "#f1cf84", "#8d3e2a"] },
        details:
          "Jauhelihalasagne tomaattikastikkeella ja juustoisella valkokastikkeella.",
        ingredients: [
          { name: "Jauheliha", amount: 400, unit: "g", category: "Liha ja kala" },
          { name: "Lasagnelevyt", amount: 250, unit: "g", category: "Kuiva-aineet" },
          { name: "Tomaattimurska", amount: 2, unit: "prk", category: "Muut" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Valkosipuli", amount: 2, unit: "kynttä", category: "Kasvikset" },
          { name: "Juustoraaste", amount: 200, unit: "g", category: "Maitotuotteet" },
          { name: "Maito", amount: 6, unit: "dl", category: "Maitotuotteet" },
          { name: "Voi", amount: 40, unit: "g", category: "Maitotuotteet" },
          { name: "Jauhot", amount: 0.75, unit: "dl", category: "Kuiva-aineet" },
          { name: "Oregano", amount: 1, unit: "tl", category: "Muut" },
        ],
        recipe: {
          sourceName: "Valio",
          sourceUrl: "https://www.valio.fi/reseptit/lasagne/",
          instructions: [
            "Paista jauheliha, sipuli ja valkosipuli.",
            "Lisää tomaattimurska ja oregano, hauduta kastikkeeksi.",
            "Valmista valkokastike maidosta, voista ja jauhoista.",
            "Kokoa lasagne kerroksittain ja paista uunissa.",
          ],
        },
      },
      {
        name: "Lihapullat",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Paista uunissa, käytä vähärasvaista jauhelihaa ja tarjoa perunan sijasta osa kasviksina.",
        },
        illustration: { kind: "meatballs", colors: ["#8a5431", "#8fbc5a", "#eed5ab"] },
        details:
          "Perinteiset lihapullat, joiden lisukkeeksi sopii peruna tai pasta.",
        ingredients: [
          { name: "Jauheliha", amount: 500, unit: "g", category: "Liha ja kala" },
          { name: "Kananmunat", amount: 1, unit: "kpl", category: "Muut" },
          { name: "Korppujauho", amount: 1, unit: "dl", category: "Kuiva-aineet" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Kerma", amount: 1, unit: "dl", category: "Maitotuotteet" },
          { name: "Suola", amount: 1, unit: "tl", category: "Muut" },
          { name: "Mustapippuri", amount: 0.5, unit: "tl", category: "Muut" },
          { name: "Maustepippuri", amount: 0.25, unit: "tl", category: "Muut" },
          { name: "Peruna", amount: 1, unit: "kg", category: "Kasvikset" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Sekoita jauheliha, muna, korppujauho, kerma, sipuli ja mausteet.",
            "Pyörittele lihapullat.",
            "Paista uunissa tai pannulla kypsiksi.",
            "Tarjoile perunan kanssa.",
          ],
        },
      },
      {
        name: "Kasvissosekeitto",
        illustration: { kind: "soup", colors: ["#ef8a3d", "#d66b59", "#f6e3b1"] },
        details:
          "Sosekeitto porkkanasta, bataatista ja inkivääristä, päälle raejuustoa.",
        ingredients: [
          { name: "Porkkana", amount: 500, unit: "g", category: "Kasvikset" },
          { name: "Bataatti", amount: 600, unit: "g", category: "Kasvikset" },
          { name: "Inkivääri", amount: 30, unit: "g", category: "Kasvikset" },
          { name: "Chili", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Kasvisliemi", amount: 1, unit: "l", category: "Kuiva-aineet" },
          { name: "Kerma", amount: 2, unit: "dl", category: "Maitotuotteet" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Valkosipuli", amount: 2, unit: "kynttä", category: "Kasvikset" },
          { name: "Korianteri", amount: 1, unit: "ruukku", category: "Kasvikset" },
          { name: "Raejuusto", amount: 200, unit: "g", category: "Maitotuotteet" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Kuullota sipuli, valkosipuli, chili ja inkivääri.",
            "Lisää porkkana ja bataatti, kaada liemi päälle.",
            "Keitä pehmeiksi ja soseuta.",
            "Viimeistele kermalla, korianterilla ja raejuustolla.",
          ],
        },
      },
      {
        name: "Kana + riisi (kastike)",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Vaihda kuohukerma ruokakermaan tai osin maitoon ja lisää kastikkeeseen enemmän sipulia ja paprikaa.",
        },
        illustration: { kind: "curry", colors: ["#f1be49", "#d96b4c", "#ffffff"] },
        details:
          "Kanafilee kermakastikkeessa, lisukkeena riisi.",
        ingredients: [
          { name: "Kanafilee", amount: 500, unit: "g", category: "Liha ja kala" },
          { name: "Riisi", amount: 3, unit: "dl", category: "Kuiva-aineet" },
          { name: "Kerma", amount: 2, unit: "dl", category: "Maitotuotteet" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Valkosipuli", amount: 2, unit: "kynttä", category: "Kasvikset" },
          { name: "Curry", amount: 1, unit: "tl", category: "Muut" },
          { name: "Paprikajauhe", amount: 1, unit: "tl", category: "Muut" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Keitä riisi kypsäksi.",
            "Paista kanafileepalat sipulin ja valkosipulin kanssa.",
            "Lisää kerma ja mausteet.",
            "Hauduta hetki ja tarjoile riisin kanssa.",
          ],
        },
      },
    ],
  },
  {
    id: 3,
    title: "Viikko 3",
    weeklyExtras: [
      {
        name: "Viikon salaatit",
        illustration: { kind: "salad", colors: ["#6fa85a", "#c43d3d", "#f4cb58"] },
        ingredients: [
          { name: "Jääsalaatti", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Kurkku", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaatti", amount: 8, unit: "kpl", category: "Kasvikset" },
        ],
      },
    ],
    meals: [
      {
        name: "Makkarakastike + peruna",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Valitse kevyempi makkara ja tee kastike tomaattimurskapohjaisena ilman kermaa.",
        },
        illustration: { kind: "stew", colors: ["#a55433", "#d58a54", "#f0d49d"] },
        details: "Makkarakastike ja keitetyt perunat.",
        ingredients: [
          { name: "Makkara", amount: 400, unit: "g", category: "Liha ja kala" },
          { name: "Peruna", amount: 1, unit: "kg", category: "Kasvikset" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaattimurska", amount: 1, unit: "prk", category: "Muut" },
          { name: "Paprika", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Lihaliemi", amount: 4, unit: "dl", category: "Muut" },
        ],
        recipe: {
          sourceName: "Valio",
          sourceUrl: "https://www.valio.fi/reseptit/makkarakastike/",
          instructions: [
            "Paista makkara ja sipuli pannulla.",
            "Lisää paprika, tomaattimurska ja lihaliemi.",
            "Anna kastikkeen hautua.",
            "Tarjoile perunoiden kanssa.",
          ],
        },
      },
      {
        name: "Pasta (kana / kala / feta / liha)",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Valitse kana tai kala, käytä kermaa vähemmän ja lisää joukkoon reilusti kasviksia.",
        },
        illustration: { kind: "pasta", colors: ["#f3cf72", "#df7d48", "#7fb362"] },
        details:
          "Muunneltava arkipasta, jossa proteiinin voi valita tilanteen mukaan.",
        ingredients: [
          { name: "Pasta", amount: 400, unit: "g", category: "Kuiva-aineet" },
          { name: "Kana", amount: 350, unit: "g", category: "Liha ja kala" },
          { name: "Kerma", amount: 2, unit: "dl", category: "Maitotuotteet" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Valkosipuli", amount: 2, unit: "kynttä", category: "Kasvikset" },
          { name: "Feta", amount: 150, unit: "g", category: "Maitotuotteet" },
        ],
        recipe: {
          sourceName: "Kotiliesi",
          sourceUrl: "https://kotiliesi.fi/resepti/kylmasavulohipasta/",
          instructions: [
            "Keitä pasta kypsäksi.",
            "Valmista kastike valitusta proteiinista, sipulista ja valkosipulista.",
            "Lisää kerma ja viimeistele fetalla tai muulla juustolla.",
            "Sekoita pasta kastikkeeseen ja tarjoile.",
          ],
        },
      },
      {
        name: "Lihakeitto",
        illustration: { kind: "soup", colors: ["#d59d5b", "#d96d55", "#90b96d"] },
        details:
          "Pitkään haudutettu lihakeitto juureksilla.",
        ingredients: [
          { name: "Keittoliha", amount: 500, unit: "g", category: "Liha ja kala" },
          { name: "Peruna", amount: 700, unit: "g", category: "Kasvikset" },
          { name: "Porkkana", amount: 4, unit: "kpl", category: "Kasvikset" },
          { name: "Lanttu", amount: 0.5, unit: "kpl", category: "Kasvikset" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Purjo", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Laakerinlehti", amount: 2, unit: "kpl", category: "Muut" },
          { name: "Mustapippuri", amount: 6, unit: "kpl", category: "Muut" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Keitä keittolihaa rauhassa, kuori vaahto pois.",
            "Lisää mausteet liemeen.",
            "Lisää juurekset ja purjo loppuvaiheessa.",
            "Keitä, kunnes kaikki on pehmeää.",
          ],
        },
      },
      {
        name: "Tacot",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Käytä vähärasvaista jauhelihaa, enemmän salaattia ja pienempi määrä juustoa sekä crème fraîchea.",
        },
        illustration: { kind: "taco", colors: ["#f2d067", "#a95d35", "#78b25b"] },
        details:
          "Tacot jauheliha- tai kanafillingillä ja crème fraîchella.",
        ingredients: [
          { name: "Tacokuoret", amount: 12, unit: "kpl", category: "Kuiva-aineet" },
          { name: "Jauheliha", amount: 400, unit: "g", category: "Liha ja kala" },
          { name: "Tacomauste", amount: 1, unit: "pss", category: "Kuiva-aineet" },
          { name: "Salaatti", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaatti", amount: 4, unit: "kpl", category: "Kasvikset" },
          { name: "Juustoraaste", amount: 150, unit: "g", category: "Maitotuotteet" },
          { name: "Salsa", amount: 1, unit: "prk", category: "Muut" },
          { name: "Kurkku", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Crème fraîche", amount: 2, unit: "prk", category: "Maitotuotteet" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Paista jauheliha ja mausta tacomausteella.",
            "Pilko salaatti, tomaatti ja kurkku.",
            "Täytä tacokuoret lihalla, kasviksilla, juustolla, salsalla ja crème fraîchella.",
            "Tarjoile heti.",
          ],
        },
      },
    ],
  },
  {
    id: 4,
    title: "Viikko 4",
    weeklyExtras: [
      {
        name: "Viikon salaatit",
        illustration: { kind: "salad", colors: ["#6fa85a", "#c43d3d", "#f4cb58"] },
        ingredients: [
          { name: "Jääsalaatti", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Kurkku", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaatti", amount: 8, unit: "kpl", category: "Kasvikset" },
        ],
      },
    ],
    meals: [
      {
        name: "Pinaattikeitto + kananmunat",
        illustration: { kind: "green-soup", colors: ["#7ea66c", "#f5f0d6", "#d8cf7a"] },
        details:
          "Valmis pakastepinaattikeitto, jonka kanssa tarjoillaan keitetyt kananmunat.",
        readyMade: true,
        ingredients: [
          { name: "Pakastepinaattikeitto", amount: 2, unit: "pss", category: "Muut" },
          { name: "Kananmunat", amount: 6, unit: "kpl", category: "Muut" },
        ],
        recipe: {
          sourceName: "Pakkauksen ohje",
          sourceUrl: "",
          instructions: [
            "Lämmitä pinaattikeitto pakkauksen ohjeen mukaan.",
            "Keitä kananmunat ja puolita ne.",
            "Tarjoile keitto kananmunien kanssa.",
          ],
        },
      },
      {
        name: "Kinkkukiusaus / Lohikiusaus",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Vaihda kerma ruokakermaan ja käytä vähemmän kinkkua tai enemmän perunaa ja sipulia suhteessa täytteeseen.",
        },
        illustration: { kind: "casserole", colors: ["#d9b26d", "#f3ddb0", "#d58d71"] },
        details:
          "Kiusausvuoka, jossa pääraaka-aineena on kinkku tai lohi.",
        ingredients: [
          { name: "Peruna", amount: 1.2, unit: "kg", category: "Kasvikset" },
          { name: "Kinkkusuikaleet", amount: 300, unit: "g", category: "Liha ja kala" },
          { name: "Kerma", amount: 3, unit: "dl", category: "Maitotuotteet" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Suikaloi perunat ja sipuli.",
            "Lado perunat, sipuli ja kinkku vuokaan.",
            "Kaada kerma päälle.",
            "Kypsennä uunissa pehmeäksi.",
          ],
        },
      },
      {
        name: "Uuniperunat täytteellä",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Täytteeseen kevyt tuorejuusto, enemmän sipulia ja vähemmän kinkkua tai lohta.",
        },
        illustration: { kind: "baked-potato", colors: ["#b87d46", "#f4ead2", "#67a86a"] },
        details:
          "Uuniperunat täytetään kinkku- tai lohitäytteellä.",
        ingredients: [
          { name: "Peruna", amount: 6, unit: "kpl", category: "Kasvikset" },
          { name: "Kinkkusuikaleet", amount: 200, unit: "g", category: "Liha ja kala" },
          { name: "Tuorejuusto", amount: 200, unit: "g", category: "Maitotuotteet" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Ruohosipuli", amount: 1, unit: "ruukku", category: "Kasvikset" },
        ],
        recipe: {
          sourceName: "Valio",
          sourceUrl: "https://www.valio.fi/reseptit/uuniperunat/",
          instructions: [
            "Kypsennä perunat uunissa pehmeiksi.",
            "Halkaise perunat ja koverra hieman sisusta.",
            "Sekoita täyte kinkusta, sipulista ja tuorejuustosta.",
            "Lusikoi täyte perunoihin ja viimeistele ruohosipulilla.",
          ],
        },
      },
      {
        name: "Tortellinivuoka",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Vähennä mozzarellaa, valitse kevytproteiiniksi tonnikala vedessä tai vähemmän jauhelihaa.",
        },
        illustration: { kind: "pasta", colors: ["#e6bd63", "#d75d4a", "#f5efe3"] },
        details:
          "Tortellinivuoka tomaattikastikkeella ja mozzarellalla.",
        ingredients: [
          { name: "Tortellini", amount: 400, unit: "g", category: "Kuiva-aineet" },
          { name: "Jauheliha", amount: 300, unit: "g", category: "Liha ja kala" },
          { name: "Tomaattikastike", amount: 1, unit: "prk", category: "Muut" },
          { name: "Mozzarella", amount: 2, unit: "kpl", category: "Maitotuotteet" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Valkosipuli", amount: 2, unit: "kynttä", category: "Kasvikset" },
          { name: "Sitruuna", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Basilika", amount: 1, unit: "ruukku", category: "Muut" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Keitä tortellinit puolikypsiksi.",
            "Paista jauheliha, sipuli ja valkosipuli.",
            "Sekoita joukkoon tomaattikastike ja tortellinit vuokaan.",
            "Lisää mozzarella päälle ja paista uunissa.",
          ],
        },
      },
    ],
  },
  {
    id: 5,
    title: "Viikko 5",
    weeklyExtras: [
      {
        name: "Viikon salaatit",
        illustration: { kind: "salad", colors: ["#6fa85a", "#c43d3d", "#f4cb58"] },
        ingredients: [
          { name: "Jääsalaatti", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Kurkku", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaatti", amount: 8, unit: "kpl", category: "Kasvikset" },
        ],
      },
    ],
    meals: [
      {
        name: "Jauheliha-bataattipannu",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Käytä vähärasvaista jauhelihaa ja lisää pannuun enemmän paprikaa tai muita kasviksia.",
        },
        illustration: { kind: "pan", colors: ["#cb6740", "#e19e42", "#7cab53"] },
        details:
          "Pannuruoka jauhelihasta, bataatista ja kasviksista.",
        ingredients: [
          { name: "Jauheliha", amount: 400, unit: "g", category: "Liha ja kala" },
          { name: "Bataatti", amount: 700, unit: "g", category: "Kasvikset" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Paprika", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Valkosipuli", amount: 2, unit: "kynttä", category: "Kasvikset" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Ruskista jauheliha pannulla.",
            "Lisää bataatti, sipuli, paprika ja valkosipuli.",
            "Kypsennä, kunnes bataatti pehmenee.",
            "Mausta ja tarjoile.",
          ],
        },
      },
      {
        name: "Lihapata",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Valitse vähärasvaisempi naudanliha ja tarjoa osa perunasta juureksilla korvattuna.",
        },
        illustration: { kind: "stew", colors: ["#8f5636", "#d28253", "#95b05d"] },
        details:
          "Naudanlihasta valmistettu arkinen lihapata.",
        ingredients: [
          { name: "Naudanliha", amount: 600, unit: "g", category: "Liha ja kala" },
          { name: "Porkkana", amount: 4, unit: "kpl", category: "Kasvikset" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaattimurska", amount: 1, unit: "prk", category: "Muut" },
          { name: "Peruna", amount: 800, unit: "g", category: "Kasvikset" },
          { name: "Laakerinlehti", amount: 2, unit: "kpl", category: "Muut" },
          { name: "Timjami", amount: 1, unit: "tl", category: "Muut" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Ruskista naudanliha ja sipuli.",
            "Lisää porkkana, peruna, tomaattimurska ja mausteet.",
            "Hauduta kypsäksi.",
            "Tarjoile padan lämmettyä hetki.",
          ],
        },
      },
      {
        name: "Kalapuikot + peruna + crème fraîche -kastike",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Valitse uunikypsennettävät kalapuikot, kevennä kastike jogurtilla ja lisää salaattia annokseen.",
        },
        illustration: { kind: "fish", colors: ["#e4c25e", "#6db0cc", "#f7f3ea"] },
        details:
          "Kalapuikot, perunat ja sitruunainen crème fraîche -kastike.",
        ingredients: [
          { name: "Kalapuikot", amount: 12, unit: "kpl", category: "Liha ja kala" },
          { name: "Peruna", amount: 1, unit: "kg", category: "Kasvikset" },
          { name: "Maito", amount: 3, unit: "dl", category: "Maitotuotteet" },
          { name: "Voi", amount: 30, unit: "g", category: "Maitotuotteet" },
          { name: "Crème fraîche", amount: 2, unit: "prk", category: "Maitotuotteet" },
          { name: "Sitruuna", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Tilli", amount: 1, unit: "ruukku", category: "Kasvikset" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Paista kalapuikot uunissa.",
            "Keitä perunat tai valmista niistä muusi maidon ja voin kanssa.",
            "Sekoita crème fraîche, sitruuna ja tilli kastikkeeksi.",
            "Tarjoile kaikki yhdessä.",
          ],
        },
      },
      {
        name: "Kanakeitto",
        illustration: { kind: "soup", colors: ["#d6aa5a", "#f0d8a7", "#81b06b"] },
        details:
          "Kanakeitto perunalla, porkkanalla ja purjolla.",
        ingredients: [
          { name: "Kana", amount: 500, unit: "g", category: "Liha ja kala" },
          { name: "Peruna", amount: 700, unit: "g", category: "Kasvikset" },
          { name: "Porkkana", amount: 3, unit: "kpl", category: "Kasvikset" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Purjo", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Kanaliemi", amount: 1.2, unit: "l", category: "Muut" },
          { name: "Persilja", amount: 1, unit: "ruukku", category: "Kasvikset" },
        ],
        recipe: {
          sourceName: "Valio",
          sourceUrl: "https://www.valio.fi/reseptit/kanakeitto/",
          instructions: [
            "Kuullota sipuli ja paista kana nopeasti.",
            "Lisää liemi, peruna, porkkana ja purjo.",
            "Keitä kypsäksi.",
            "Viimeistele persiljalla.",
          ],
        },
      },
    ],
  },
  {
    id: 6,
    title: "Viikko 6",
    weeklyExtras: [
      {
        name: "Viikon salaatit",
        illustration: { kind: "salad", colors: ["#6fa85a", "#c43d3d", "#f4cb58"] },
        ingredients: [
          { name: "Jääsalaatti", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Kurkku", amount: 2, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaatti", amount: 8, unit: "kpl", category: "Kasvikset" },
        ],
      },
    ],
    meals: [
      {
        name: "Kebab + tomaattisoosi + riisi + jogurtti",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Valitse vähärasvaisempi kebabliha, lisää enemmän salaattia ja vähennä riisin määrää annoksessa.",
        },
        illustration: { kind: "kebab", colors: ["#9e5636", "#d45143", "#f5e2d2"] },
        details:
          "Kebabannos riisillä, tomaattisoosilla, jogurtilla ja raikkailla kasviksilla.",
        ingredients: [
          { name: "Kebabliha", amount: 500, unit: "g", category: "Liha ja kala" },
          { name: "Riisi", amount: 3, unit: "dl", category: "Kuiva-aineet" },
          { name: "Tomaattisoosi", amount: 1, unit: "prk", category: "Muut" },
          { name: "Jogurtti", amount: 200, unit: "g", category: "Maitotuotteet" },
          { name: "Salaatti", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaatti", amount: 4, unit: "kpl", category: "Kasvikset" },
          { name: "Kurkku", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Punasipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Keitä riisi kypsäksi.",
            "Lämmitä kebabliha ja tomaattisoosi.",
            "Pilko salaatti, tomaatti, kurkku ja punasipuli.",
            "Kokoa annos ja lisää jogurtti päälle.",
          ],
        },
      },
      {
        name: "Kookoskana",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Käytä osa kookosmaidosta ruokakermana tai liemellä kevennettynä ja lisää kasviksia kastikkeeseen.",
        },
        illustration: { kind: "curry", colors: ["#f0ba46", "#efead8", "#d65f4f"] },
        details:
          "Kookoskana riisin kanssa, mausteina chili, curry ja lime.",
        ingredients: [
          { name: "Kana", amount: 500, unit: "g", category: "Liha ja kala" },
          { name: "Kookosmaito", amount: 2, unit: "prk", category: "Muut" },
          { name: "Chili", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Paprika", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Valkosipuli", amount: 2, unit: "kynttä", category: "Kasvikset" },
          { name: "Inkivääri", amount: 30, unit: "g", category: "Kasvikset" },
          { name: "Lime", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Curry", amount: 1, unit: "tl", category: "Muut" },
          { name: "Riisi", amount: 3, unit: "dl", category: "Kuiva-aineet" },
        ],
        recipe: {
          sourceName: "Oma perusohje",
          sourceUrl: "",
          instructions: [
            "Paista kana, sipuli, paprika, chili, valkosipuli ja inkivääri.",
            "Lisää kookosmaito ja curry.",
            "Hauduta kypsäksi ja viimeistele limellä.",
            "Tarjoile riisin kanssa.",
          ],
        },
      },
      {
        name: "Jauhelihakastike + peruna",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Tee kastike tomaattimurskapohjaisena ja käytä vähärasvaista jauhelihaa.",
        },
        illustration: { kind: "stew", colors: ["#995539", "#d17350", "#ead8b1"] },
        details:
          "Jauhelihakastike perunoiden kanssa.",
        ingredients: [
          { name: "Jauheliha", amount: 400, unit: "g", category: "Liha ja kala" },
          { name: "Peruna", amount: 1, unit: "kg", category: "Kasvikset" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Tomaattimurska", amount: 1, unit: "prk", category: "Muut" },
          { name: "Valkosipuli", amount: 2, unit: "kynttä", category: "Kasvikset" },
          { name: "Oregano", amount: 1, unit: "tl", category: "Muut" },
        ],
        recipe: {
          sourceName: "Valio",
          sourceUrl: "https://www.valio.fi/reseptit/jauhelihakastike/",
          instructions: [
            "Paista jauheliha, sipuli ja valkosipuli.",
            "Lisää tomaattimurska ja oregano.",
            "Anna hautua kastikkeeksi.",
            "Tarjoile keitettyjen perunoiden kanssa.",
          ],
        },
      },
      {
        name: "Hirvi-stroganoff",
        hasLightVersion: true,
        lightVersion: {
          title: "Kevytversio",
          summary:
            "Kevennä kastike ruokakermalla tai osin jogurtilla ja pidä smetanan määrä pienempänä.",
        },
        illustration: { kind: "stew", colors: ["#7f4a38", "#be7a58", "#f0e1bc"] },
        details:
          "Hirvenlihasta valmistettu stroganoff suolakurkulla ja smetanalla.",
        ingredients: [
          { name: "Hirvenliha", amount: 600, unit: "g", category: "Liha ja kala" },
          { name: "Sipuli", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Suolakurkku", amount: 3, unit: "kpl", category: "Muut" },
          { name: "Tomaattipyree", amount: 2, unit: "rkl", category: "Muut" },
          { name: "Lihaliemi", amount: 5, unit: "dl", category: "Muut" },
          { name: "Smetana", amount: 2, unit: "dl", category: "Maitotuotteet" },
          { name: "Sinappi", amount: 1, unit: "tl", category: "Muut" },
          { name: "Paprika", amount: 1, unit: "kpl", category: "Kasvikset" },
          { name: "Riisi", amount: 3, unit: "dl", category: "Kuiva-aineet" },
        ],
        recipe: {
          sourceName: "Kotikokki",
          sourceUrl: "https://www.kotikokki.net/reseptit/nayta/853489/Hirvi-stroganoff/",
          instructions: [
            "Ruskista hirvenliha ja sipuli.",
            "Lisää tomaattipyree, paprika, suolakurkku ja lihaliemi.",
            "Hauduta pehmeäksi.",
            "Viimeistele smetanalla ja tarjoile riisin kanssa.",
          ],
        },
      },
    ],
  },
];
