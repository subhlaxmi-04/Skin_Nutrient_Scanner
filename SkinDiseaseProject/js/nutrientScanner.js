// Educational rule-based nutrient scanner — no AI/ML

const NUTRIENT_DB = {
  iron: {
    id: "iron",
    name: "Iron Deficiency",
    icon: "🩸",
    severity: "Moderate",
    description: "Iron helps carry oxygen in your blood. Low iron often shows as pale, tired-looking skin.",
    symptomKeys: ["pale_skin", "dark_circles", "brittle_nails", "hair_fall", "tired_appearance", "dry_skin"],
    foods: ["Spinach", "Dates", "Beetroot", "Red meat"],
    tips: ["Pair iron foods with vitamin C", "Avoid tea right after meals", "Get enough sleep"],
    images: []
  },
  vitamin_a: {
    id: "vitamin_a",
    name: "Vitamin A Deficiency",
    icon: "🥕",
    severity: "Mild",
    description: "Vitamin A keeps skin cells healthy. Low levels can cause very dry, rough, or flaky skin.",
    symptomKeys: ["dry_skin", "rough_skin", "flaky_skin", "acne", "dry_eyes"],
    foods: ["Carrot", "Sweet potato", "Milk"],
    tips: ["Eat orange vegetables daily", "Moisturize dry skin", "Avoid harsh soaps"],
    images: []
  },
  vitamin_c: {
    id: "vitamin_c",
    name: "Vitamin C Deficiency",
    icon: "🍊",
    severity: "Moderate",
    description: "Vitamin C builds collagen for skin repair. Low levels may cause slow healing and rough skin.",
    symptomKeys: ["slow_wound_healing", "dry_skin", "rough_skin", "bleeding_gums", "dark_spots"],
    foods: ["Orange", "Lemon", "Amla", "Strawberry"],
    tips: ["Eat fresh fruit daily", "Protect skin from injury", "Stay hydrated"],
    images: []
  },
  vitamin_b12: {
    id: "vitamin_b12",
    name: "Vitamin B12 Deficiency",
    icon: "🥛",
    severity: "Moderate",
    description: "Vitamin B12 supports blood and nerves. Low B12 can cause pale skin and dark patches.",
    symptomKeys: ["pale_skin", "hyperpigmentation", "mouth_ulcers", "tired_appearance", "hair_fall"],
    foods: ["Eggs", "Fish", "Dairy products"],
    tips: ["Include dairy or fortified foods", "Vegetarians: check B12 intake", "Eat balanced meals"],
    images: []
  },
  zinc: {
    id: "zinc",
    name: "Zinc Deficiency",
    icon: "🥜",
    severity: "Mild",
    description: "Zinc helps skin heal. Low zinc is linked to acne, redness, and slow healing.",
    symptomKeys: ["acne", "slow_wound_healing", "skin_redness", "hair_fall", "flaky_skin"],
    foods: ["Nuts", "Seeds", "Beans"],
    tips: ["Eat seeds and legumes often", "Keep skin clean and moisturized", "Do not pick at acne"],
    images: []
  },
  protein: {
    id: "protein",
    name: "Protein Deficiency",
    icon: "🥚",
    severity: "Moderate",
    description: "Protein builds skin and hair. Low protein can cause dull skin, swelling, and weak nails.",
    symptomKeys: ["hair_fall", "dull_skin", "brittle_nails", "dry_skin", "swelling"],
    foods: ["Eggs", "Chicken", "Soybeans", "Milk"],
    tips: ["Eat protein every meal", "Include dal, eggs, or milk daily", "Drink enough water"],
    images: []
  },
  iodine: {
    id: "iodine",
    name: "Iodine Deficiency",
    icon: "🧂",
    severity: "Moderate",
    description: "Iodine supports thyroid health. Low iodine can cause dry, rough skin and puffy face.",
    symptomKeys: ["dry_skin", "puffy_face", "hair_thinning", "rough_skin"],
    foods: ["Iodized salt", "Fish", "Dairy"],
    tips: ["Use iodized salt in cooking", "Include fish or dairy if possible", "See doctor if neck swells"],
    images: []
  },
  magnesium: {
    id: "magnesium",
    name: "Magnesium Deficiency",
    icon: "🌿",
    severity: "Mild",
    description: "Magnesium helps calm skin. Low levels may cause acne, dark circles, and tired look.",
    symptomKeys: ["acne", "dark_circles", "dry_skin", "tired_appearance", "muscle_cramps"],
    foods: ["Banana", "Nuts", "Dark chocolate", "Spinach"],
    tips: ["Eat leafy greens and nuts", "Reduce excess caffeine", "Stretch and rest muscles"],
    images: []
  },
};

const REFERRAL_DOCTORS = [
  {
    name: "Dr. Priya Sharma",
    phone: "+91 98765 43210",
    hospital: "City Skin & Nutrition Hospital, Delhi",
  },
  {
    name: "Dr. Rahul Mehta",
    phone: "+91 91234 56789",
    hospital: "Apollo Wellness Centre, Mumbai",
  },
  {
    name: "Dr. Ananya Iyer",
    phone: "+91 99887 76655",
    hospital: "GreenLife Multispeciality Hospital, Bangalore",
  },
];

const SYMPTOM_CHECKLIST = [
  { id: "pale_skin", label: "Pale skin" },
  { id: "dark_circles", label: "Dark circles" },
  { id: "brittle_nails", label: "Brittle nails" },
  { id: "hair_fall", label: "Hair fall" },
  { id: "tired_appearance", label: "Tired appearance" },
  { id: "dry_skin", label: "Dry skin" },
  { id: "rough_skin", label: "Rough skin" },
  { id: "flaky_skin", label: "Flaky skin" },
  { id: "acne", label: "Acne" },
  { id: "dry_eyes", label: "Dry eyes" },
  { id: "slow_wound_healing", label: "Slow wound healing" },
  { id: "bleeding_gums", label: "Bleeding gums" },
  { id: "dark_spots", label: "Dark spots" },
  { id: "hyperpigmentation", label: "Hyperpigmentation" },
  { id: "mouth_ulcers", label: "Mouth ulcers" },
  { id: "skin_redness", label: "Skin redness" },
  { id: "dull_skin", label: "Dull skin" },
  { id: "swelling", label: "Swelling" },
  { id: "puffy_face", label: "Puffy face" },
  { id: "hair_thinning", label: "Hair thinning" },
  { id: "muscle_cramps", label: "Muscle cramps" },
];

function analyzeNutrients(selectedSymptomIds, lifestyle = {}) {
  if (!selectedSymptomIds.length) return [];

  const results = Object.values(NUTRIENT_DB).map((nutrient) => {
    const matchedSymptoms = nutrient.symptomKeys.filter((key) =>
      selectedSymptomIds.includes(key)
    );
    let score = matchedSymptoms.length;

    if (lifestyle.diet === "vegetarian" || lifestyle.diet === "vegan") score += 1;
    if (lifestyle.diet === "non_vegetarian") score += 0;
    if (lifestyle.diet === "eggetarian") score += 0;
    if (lifestyle.diet === "low_protein") score += 2;
    if (lifestyle.sleep === "poor") {
      if (["iron", "magnesium", "vitamin_b12"].includes(nutrient.id)) score += 1;
    }
    if (lifestyle.water === "low" || lifestyle.water === "dehydrated" || lifestyle.water === "irregular") {
      if (["vitamin_c", "vitamin_a"].includes(nutrient.id)) score += 1;
    }
    if (lifestyle.water === "moderate") {
      if (nutrient.id === "vitamin_c") score += 0;
    }
    if (lifestyle.stress === "high" && ["magnesium", "zinc"].includes(nutrient.id)) score += 1;

    const maxPossible = nutrient.symptomKeys.length;
    const confidence = Math.min(
      95,
      Math.round((matchedSymptoms.length / maxPossible) * 70 + score * 5 + 15)
    );

    return {
      ...nutrient,
      score,
      matchedSymptoms,
      matchedLabels: matchedSymptoms.map(
        (id) => SYMPTOM_CHECKLIST.find((s) => s.id === id)?.label || id
      ),
      confidence,
    };
  });

  return results
    .filter((r) => r.matchedSymptoms.length > 0)
    .sort((a, b) => b.score - a.score || b.confidence - a.confidence)
    .slice(0, 3);
}
