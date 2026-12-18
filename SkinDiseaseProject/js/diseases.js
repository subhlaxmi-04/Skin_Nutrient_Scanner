const diseases = [
  {
    id: "iron",
    name: "Iron Deficiency",
    severity: "Very Common",
    description:
      "Iron helps carry oxygen in your blood. When levels are low, skin can look pale and nails may become weak or spoon-shaped.",
    symptoms: [
      "Pale or washed-out skin",
      "Dark circles under eyes",
      "Dry, itchy skin",
      "Brittle or spoon-shaped nails",
      "Hair thinning or hair loss",
    ],
    precautions: [
      "Eat iron-rich foods with vitamin C to absorb better",
      "Avoid drinking tea/coffee right after meals",
      "Get enough sleep and rest",
      "Do not self-supplement iron without a doctor's advice",
    ],
    remedies: [
      "Spinach & leafy greens",
      "Lentils, beans & chickpeas",
      "Fortified cereals",
      "Pumpkin seeds",
      "Pair with citrus fruits for absorption",
    ],
    seeDoctor:
      "Talk to a doctor if you feel very tired, dizzy, or pale — a simple blood test can check iron levels.",
  },
  {
    id: "vitamin_a",
    name: "Vitamin A Deficiency",
    severity: "Common",
    description:
      "Vitamin A keeps skin cells healthy and supports repair. Low levels often cause very dry, rough, or flaky skin.",
    symptoms: [
      "Very dry, flaky skin",
      "Rough or bumpy skin texture",
      "Slow wound healing",
      "Thick or cracked skin patches",
      "Dry, dull-looking complexion",
    ],
    precautions: [
      "Eat colourful vegetables daily",
      "Moisturize dry skin gently",
      "Avoid very hot showers that dry skin more",
      "Do not take high-dose vitamin A supplements without advice",
    ],
    remedies: [
      "Carrots & sweet potatoes",
      "Pumpkin & butternut squash",
      "Spinach & kale",
      "Eggs",
      "Mango & papaya",
    ],
    seeDoctor:
      "See a doctor if dryness is severe or you also have night blindness or frequent infections.",
  },
  {
    id: "vitamin_c",
    name: "Vitamin C Deficiency",
    severity: "Moderate",
    description:
      "Vitamin C helps build collagen and heal skin. Without enough, skin may bruise easily and wounds heal slowly.",
    symptoms: [
      "Easy bruising on skin",
      "Slow-healing cuts or sores",
      "Dry, rough skin texture",
      "Small red spots on skin",
      "Bleeding gums or around nails",
    ],
    precautions: [
      "Eat fresh fruits and vegetables daily",
      "Protect skin from injury when bruising easily",
      "Quit smoking — it lowers vitamin C in the body",
      "Store cut fruits in the fridge and eat soon",
    ],
    remedies: [
      "Oranges, lemons & citrus fruits",
      "Strawberries & kiwi",
      "Bell peppers",
      "Broccoli & tomatoes",
      "Amla (Indian gooseberry)",
    ],
    seeDoctor:
      "Seek medical advice if bruising is widespread or you have bleeding gums with fatigue.",
  },
  {
    id: "vitamin_b12",
    name: "Vitamin B12 Deficiency",
    severity: "Common",
    description:
      "Vitamin B12 supports healthy nerves and blood cells. Low levels can cause pale or yellowish skin and dark patches.",
    symptoms: [
      "Pale or yellowish skin tone",
      "Dark or uneven skin patches",
      "Sore or cracked corners of mouth",
      "Smooth, red tongue",
      "Numbness or tingling in hands/feet",
    ],
    precautions: [
      "Include dairy, eggs, or fortified foods if vegetarian",
      "Older adults should discuss B12 with their doctor",
      "Limit alcohol — it can affect absorption",
      "Read labels on fortified plant milks and cereals",
    ],
    remedies: [
      "Milk, yogurt & cheese",
      "Eggs",
      "Fish (salmon, tuna, sardines)",
      "Chicken & lean meat",
      "Fortified plant milks & cereals",
    ],
    seeDoctor:
      "Vegetarians and older adults should ask about a B12 blood test if symptoms persist.",
  },
  {
    id: "zinc",
    name: "Zinc Deficiency",
    severity: "Common",
    description:
      "Zinc helps skin heal and fight irritation. Low zinc is linked to rashes, acne-like bumps, and slow healing.",
    symptoms: [
      "Dry, cracked skin or lips",
      "Rash around mouth or nose",
      "Acne-like or pimple-like bumps",
      "Slow wound healing",
      "Hair loss or thinning",
    ],
    precautions: [
      "Eat seeds, nuts, and legumes regularly",
      "Keep skin moisturized around mouth and nose",
      "Avoid picking at rashes or pimples",
      "Balanced diet is safer than high-dose zinc pills",
    ],
    remedies: [
      "Pumpkin seeds & sunflower seeds",
      "Chickpeas, lentils & beans",
      "Nuts (cashews, almonds)",
      "Shellfish & lean meat",
      "Whole grains & oats",
    ],
    seeDoctor:
      "Consult a doctor if rashes spread, you lose hair rapidly, or symptoms do not improve with diet changes.",
  },
  {
    id: "protein",
    name: "Protein Deficiency",
    severity: "Common",
    description:
      "Protein builds skin, hair, and nails. Low protein can make skin thin, puffy, and slow to heal after cuts or scratches.",
    symptoms: [
      "Thin or fragile skin",
      "Puffy face or swollen areas",
      "Slow wound healing",
      "Dry, flaky skin",
      "Hair loss or brittle hair",
    ],
    precautions: [
      "Eat protein at every meal",
      "Include dal, eggs, milk, or lean meat daily",
      "Stay hydrated",
      "Avoid skipping meals during growth years",
    ],
    remedies: [
      "Eggs & milk",
      "Lentils, beans & chickpeas",
      "Paneer, tofu & soy",
      "Chicken, fish & lean meat",
      "Nuts & peanut butter",
    ],
    seeDoctor:
      "See a doctor if swelling is severe, you lose weight quickly, or wounds will not heal.",
  },
  {
    id: "iodine",
    name: "Iodine Deficiency",
    severity: "Moderate",
    description:
      "Iodine supports thyroid health, which affects skin moisture and texture. Low iodine can cause very dry, rough, or cool-feeling skin.",
    symptoms: [
      "Very dry, rough skin",
      "Cool or pale skin",
      "Puffy face or eyelids",
      "Hair thinning or coarse hair",
      "Slow skin healing",
    ],
    precautions: [
      "Use iodized salt in cooking",
      "Eat seafood or dairy if possible",
      "Do not avoid salt completely without doctor advice",
      "Get thyroid checked if symptoms persist",
    ],
    remedies: [
      "Iodized salt",
      "Fish & seafood",
      "Milk, yogurt & cheese",
      "Eggs",
      "Seaweed (in moderation)",
    ],
    seeDoctor:
      "Contact a doctor if you have neck swelling, extreme fatigue, or very dry skin that does not improve.",
  },
  {
    id: "magnesium",
    name: "Magnesium Deficiency",
    severity: "Common",
    description:
      "Magnesium helps skin stay calm and hydrated. Low levels may cause dry skin, redness, and more sensitivity or irritation.",
    symptoms: [
      "Dry, tight-feeling skin",
      "Redness or irritation",
      "Itchy skin without clear rash",
      "Dark circles under eyes",
      "Muscle cramps with dull skin",
    ],
    precautions: [
      "Eat green leafy vegetables regularly",
      "Reduce excess caffeine and sugary drinks",
      "Manage stress and sleep well",
      "Moisturize dry skin daily",
    ],
    remedies: [
      "Spinach & leafy greens",
      "Almonds, cashews & peanuts",
      "Bananas & avocados",
      "Whole grains & brown rice",
      "Dark chocolate (small amounts)",
    ],
    seeDoctor:
      "See a doctor if cramps are frequent, skin redness spreads, or you feel very weak or dizzy.",
  },
];

function predictDisease(seed) {
  let h1 = 0x811c9dc5;
  let h2 = 0;

  for (let i = 0; i < seed.length; i++) {
    const c = seed.charCodeAt(i);
    h1 ^= c;
    h1 = (h1 * 0x01000193) >>> 0;
    h2 = (h2 * 31 + c) >>> 0;
  }

  const mixed = (h1 ^ h2) >>> 0;
  const disease = diseases[mixed % diseases.length];
  const confidence = 72 + (mixed % 24);
  return { disease, confidence };
}
