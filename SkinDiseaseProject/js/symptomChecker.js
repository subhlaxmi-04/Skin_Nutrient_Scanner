// ── Nutrient Deficiency Checker Engine ────────────────────────────────────

const symptomNutrientMap = [
  {
    id: "iron",
    name: "Iron Deficiency",
    severity: "Very Common",
    icon: "🩸",
    description:
      "Iron helps carry oxygen in your blood. When levels are low, skin can look pale and nails may become weak or spoon-shaped.",
    symptoms: [
      "Pale or washed-out skin",
      "Dark circles under eyes",
      "Dry, itchy skin",
      "Brittle or spoon-shaped nails",
      "Hair thinning or hair loss",
    ],
    foods: [
      "Spinach & leafy greens",
      "Lentils, beans & chickpeas",
      "Red meat & liver (in moderation)",
      "Fortified cereals",
      "Pumpkin seeds",
    ],
    seeDoctor:
      "Talk to a doctor if you feel very tired, dizzy, or pale — a simple blood test can check iron levels.",
    keywords: [
      "pale skin",
      "pale",
      "washed out",
      "dark circles",
      "tired looking",
      "brittle nails",
      "spoon nails",
      "hair loss",
      "hair thinning",
      "pale lips",
      "pale nails",
      "anemia skin",
      "dull skin",
      "fatigue skin",
    ],
  },
  {
    id: "vitamin_a",
    name: "Vitamin A Deficiency",
    severity: "Common",
    icon: "🥕",
    description:
      "Vitamin A keeps skin cells healthy and supports repair. Low levels often cause very dry, rough, or flaky skin.",
    symptoms: [
      "Very dry, flaky skin",
      "Rough or bumpy skin (like goosebumps)",
      "Slow wound healing",
      "Thick or cracked skin patches",
      "Dry, dull-looking complexion",
    ],
    foods: [
      "Carrots & sweet potatoes",
      "Pumpkin & butternut squash",
      "Spinach & kale",
      "Eggs",
      "Mango & papaya",
    ],
    seeDoctor:
      "See a doctor if dryness is severe or you also have night blindness or frequent infections.",
    keywords: [
      "dry flaky",
      "flaky skin",
      "rough bumps",
      "goosebumps",
      "bumpy skin",
      "dry rough",
      "scaly dry",
      "slow healing",
      "poor healing",
      "thick skin patches",
      "cracked skin",
      "very dry",
      "keratosis",
      "sandpaper skin",
      "dry complexion",
    ],
  },
  {
    id: "vitamin_c",
    name: "Vitamin C Deficiency",
    severity: "Moderate",
    icon: "🍊",
    description:
      "Vitamin C helps build collagen and heal skin. Without enough, skin may bruise easily and wounds heal slowly.",
    symptoms: [
      "Easy bruising on skin",
      "Slow-healing cuts or sores",
      "Dry, rough skin texture",
      "Small red spots (petechiae)",
      "Bleeding gums or around nails",
    ],
    foods: [
      "Oranges, lemons & citrus fruits",
      "Strawberries & kiwi",
      "Bell peppers (red & green)",
      "Broccoli & tomatoes",
      "Amla (Indian gooseberry)",
    ],
    seeDoctor:
      "Seek medical advice if bruising is widespread or you have bleeding gums with fatigue.",
    keywords: [
      "bruising",
      "bruise easily",
      "easy bruising",
      "slow healing",
      "slow healing cuts",
      "rough dry",
      "red spots",
      "petechiae",
      "bleeding gums",
      "fragile skin",
      "weak skin",
      "scurvy",
      "bleeding skin",
      "spots on skin",
    ],
  },
  {
    id: "vitamin_b12",
    name: "Vitamin B12 Deficiency",
    severity: "Common",
    icon: "🥛",
    description:
      "Vitamin B12 supports healthy nerves and blood cells. Low levels can cause pale or yellowish skin and dark patches.",
    symptoms: [
      "Pale or yellowish skin tone",
      "Dark or uneven skin patches",
      "Sore or cracked corners of mouth",
      "Smooth, red tongue",
      "Numbness or tingling in hands/feet",
    ],
    foods: [
      "Milk, yogurt & cheese",
      "Eggs",
      "Fish (salmon, tuna, sardines)",
      "Chicken & lean meat",
      "Fortified plant milks & cereals",
    ],
    seeDoctor:
      "Vegetarians and older adults should ask about a B12 blood test if symptoms persist.",
    keywords: [
      "yellowish skin",
      "pale yellow",
      "sallow",
      "dark patches",
      "uneven patches",
      "hyperpigmentation",
      "mouth sores",
      "cracked corners mouth",
      "sore tongue",
      "red tongue",
      "tingling hands",
      "numbness",
      "pale skin yellow",
      "dark spots face",
    ],
  },
  {
    id: "zinc",
    name: "Zinc Deficiency",
    severity: "Common",
    icon: "🥜",
    description:
      "Zinc helps skin heal and fight irritation. Low zinc is linked to rashes, acne-like bumps, and slow healing.",
    symptoms: [
      "Dry, cracked skin or lips",
      "Rash around mouth or nose",
      "Acne-like or pimple-like bumps",
      "Slow wound healing",
      "Hair loss or thinning",
    ],
    foods: [
      "Pumpkin seeds & sunflower seeds",
      "Chickpeas, lentils & beans",
      "Nuts (cashews, almonds)",
      "Shellfish & lean meat",
      "Whole grains & oats",
    ],
    seeDoctor:
      "Consult a doctor if rashes spread, you lose hair rapidly, or symptoms do not improve with diet changes.",
    keywords: [
      "dry cracked lips",
      "cracked lips",
      "rash mouth",
      "rash nose",
      "perioral rash",
      "acne bumps",
      "pimple like",
      "slow healing",
      "dermatitis",
      "itchy rash",
      "hair loss",
      "hair thinning",
      "zinc rash",
      "cracked skin",
      "dry lips",
    ],
  },
  {
    id: "protein",
    name: "Protein Deficiency",
    severity: "Common",
    icon: "🥚",
    description:
      "Protein builds skin, hair, and nails. Low protein can make skin thin, puffy, and slow to heal.",
    symptoms: [
      "Thin or fragile skin",
      "Puffy face or swollen areas",
      "Slow wound healing",
      "Dry, flaky skin",
      "Hair loss or brittle hair",
    ],
    foods: [
      "Eggs & milk",
      "Lentils, beans & chickpeas",
      "Paneer, tofu & soy",
      "Chicken, fish & lean meat",
      "Nuts & peanut butter",
    ],
    seeDoctor: "See a doctor if swelling is severe or wounds will not heal.",
    keywords: [
      "thin skin",
      "fragile skin",
      "puffy face",
      "swollen face",
      "puffy skin",
      "brittle hair",
      "protein",
      "kwashiorkor",
      "edema",
    ],
  },
  {
    id: "iodine",
    name: "Iodine Deficiency",
    severity: "Moderate",
    icon: "🧂",
    description:
      "Iodine supports thyroid health. Low iodine can cause very dry, rough, or cool-feeling skin.",
    symptoms: [
      "Very dry, rough skin",
      "Cool or pale skin",
      "Puffy face or eyelids",
      "Hair thinning or coarse hair",
      "Slow skin healing",
    ],
    foods: [
      "Iodized salt",
      "Fish & seafood",
      "Milk, yogurt & cheese",
      "Eggs",
      "Seaweed (in moderation)",
    ],
    seeDoctor: "Contact a doctor if you have neck swelling or extreme fatigue.",
    keywords: [
      "puffy eyelids",
      "puffy face",
      "cool skin",
      "coarse hair",
      "thyroid skin",
      "iodine",
      "dry rough",
      "goiter",
    ],
  },
  {
    id: "magnesium",
    name: "Magnesium Deficiency",
    severity: "Common",
    icon: "🌿",
    description:
      "Magnesium helps skin stay calm and hydrated. Low levels may cause dry, red, or irritated skin.",
    symptoms: [
      "Dry, tight-feeling skin",
      "Redness or irritation",
      "Itchy skin without clear rash",
      "Dark circles under eyes",
      "Muscle cramps with dull skin",
    ],
    foods: [
      "Spinach & leafy greens",
      "Almonds, cashews & peanuts",
      "Bananas & avocados",
      "Whole grains & brown rice",
      "Dark chocolate (small amounts)",
    ],
    seeDoctor: "See a doctor if redness spreads or you feel very weak or dizzy.",
    keywords: [
      "tight skin",
      "red irritated",
      "skin redness",
      "muscle cramps",
      "magnesium",
      "sensitive skin",
      "irritated skin",
    ],
  },
];

// ── Symptom groups (skin signs linked to nutrients) ───────────────────────
const symptomGroups = [
  {
    group: "Skin Colour & Tone",
    icon: "🎨",
    symptoms: [
      {
        id: "pale_skin",
        label: "Pale / washed-out skin",
        keywords: ["pale skin", "pale", "washed out", "pale lips", "pale nails", "dull skin"],
      },
      {
        id: "yellowish_skin",
        label: "Yellowish or sallow skin",
        keywords: ["yellowish skin", "pale yellow", "sallow", "pale skin yellow"],
      },
      {
        id: "dark_circles",
        label: "Dark circles under eyes",
        keywords: ["dark circles", "tired looking", "under eye dark"],
      },
      {
        id: "dark_patches",
        label: "Dark or uneven skin patches",
        keywords: ["dark patches", "uneven patches", "hyperpigmentation", "dark spots face"],
      },
      {
        id: "bruising",
        label: "Easy bruising on skin",
        keywords: ["bruising", "bruise easily", "easy bruising", "red spots", "petechiae"],
      },
    ],
  },
  {
    group: "Skin Texture",
    icon: "✋",
    symptoms: [
      {
        id: "dry_flaky",
        label: "Dry / flaky skin",
        keywords: ["dry flaky", "flaky skin", "very dry", "dry complexion", "scaly dry"],
      },
      {
        id: "rough_bumps",
        label: "Rough or bumpy skin",
        keywords: ["rough bumps", "goosebumps", "bumpy skin", "sandpaper skin", "keratosis"],
      },
      {
        id: "cracked_skin",
        label: "Cracked skin or lips",
        keywords: ["cracked skin", "cracked lips", "dry cracked lips", "thick skin patches"],
      },
      {
        id: "itchy_rash",
        label: "Itchy or irritated rash",
        keywords: ["itchy rash", "dermatitis", "rash mouth", "rash nose", "perioral rash"],
      },
      {
        id: "acne_bumps",
        label: "Acne-like or pimple bumps",
        keywords: ["acne bumps", "pimple like", "zinc rash"],
      },
    ],
  },
  {
    group: "Healing & Nails",
    icon: "🩹",
    symptoms: [
      {
        id: "slow_healing",
        label: "Slow-healing cuts or sores",
        keywords: ["slow healing", "slow healing cuts", "poor healing", "weak skin"],
      },
      {
        id: "brittle_nails",
        label: "Brittle or weak nails",
        keywords: ["brittle nails", "spoon nails", "pale nails", "weak nails"],
      },
      {
        id: "bleeding_gums",
        label: "Bleeding gums or around nails",
        keywords: ["bleeding gums", "bleeding skin", "fragile skin"],
      },
      {
        id: "mouth_sores",
        label: "Sore or cracked mouth corners",
        keywords: ["mouth sores", "cracked corners mouth", "sore tongue", "red tongue"],
      },
    ],
  },
  {
    group: "Hair & Other Signs",
    icon: "💇",
    symptoms: [
      {
        id: "hair_loss",
        label: "Hair thinning or hair loss",
        keywords: ["hair loss", "hair thinning", "bald patches"],
      },
      {
        id: "tingling",
        label: "Tingling or numbness in hands/feet",
        keywords: ["tingling hands", "numbness", "tingling feet"],
      },
      {
        id: "fatigue_look",
        label: "Tired, dull-looking complexion",
        keywords: ["fatigue skin", "tired looking", "dull skin", "anemia skin"],
      },
    ],
  },
];

const allSymptomTags = symptomGroups.flatMap((g) => g.symptoms);

function checkSymptoms(selectedIds) {
  if (!selectedIds.length) return [];
  const selectedKeywords = [];
  selectedIds.forEach((id) => {
    const tag = allSymptomTags.find((t) => t.id === id);
    if (tag) selectedKeywords.push(...tag.keywords);
  });
  const scored = symptomNutrientMap.map((nutrient) => {
    let score = 0;
    selectedKeywords.forEach((kw) => {
      if (
        nutrient.keywords.some(
          (nk) =>
            nk.toLowerCase().includes(kw.toLowerCase()) ||
            kw.toLowerCase().includes(nk.toLowerCase())
        )
      )
        score++;
    });
    return { ...nutrient, score };
  });
  return scored.filter((d) => d.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
}
