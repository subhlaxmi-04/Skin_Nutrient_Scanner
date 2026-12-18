export type Disease = {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  symptoms: string[];
  precautions: string[];
  remedies: string[];
  severity: "Mild" | "Moderate" | "Serious";
  seeDoctor: string;
};

export const diseases: Disease[] = [
  {
    id: "acne",
    name: "Acne Vulgaris",
    shortDescription: "Common inflammatory condition of hair follicles and sebaceous glands.",
    description:
      "Acne occurs when hair follicles become clogged with oil and dead skin cells. It commonly affects teenagers and young adults, appearing on the face, chest and back.",
    symptoms: ["Whiteheads & blackheads", "Pimples and pustules", "Cysts under the skin", "Oily skin"],
    precautions: ["Wash face twice daily with a mild cleanser", "Avoid touching or squeezing pimples", "Use non-comedogenic skincare", "Keep hair clean and off the face"],
    remedies: ["Topical benzoyl peroxide or salicylic acid", "Tea tree oil spot treatment", "Balanced low-glycemic diet", "Stay well hydrated"],
    severity: "Mild",
    seeDoctor: "Consult a dermatologist if acne is cystic, painful, or causing scarring.",
  },
  {
    id: "eczema",
    name: "Eczema (Atopic Dermatitis)",
    shortDescription: "Chronic condition causing itchy, inflamed skin patches.",
    description:
      "Eczema is a long-term condition where the skin's barrier function is impaired, leading to dryness and inflammation. It often flares due to allergens, stress, or irritants.",
    symptoms: ["Intense itching", "Red or brownish patches", "Dry, cracked skin", "Small raised bumps"],
    precautions: ["Moisturize at least twice daily", "Avoid harsh soaps and hot water", "Identify and avoid triggers", "Wear soft, breathable fabrics"],
    remedies: ["Fragrance-free emollients", "Oatmeal baths to soothe itching", "Cool compresses on flare-ups", "Topical corticosteroid (as prescribed)"],
    severity: "Moderate",
    seeDoctor: "See a doctor if eczema is widespread, infected, or disrupts sleep.",
  },
  {
    id: "psoriasis",
    name: "Psoriasis",
    shortDescription: "Autoimmune condition causing rapid skin cell turnover.",
    description:
      "Psoriasis causes thick, scaly plaques as skin cells grow too quickly. It commonly appears on elbows, knees, scalp and lower back.",
    symptoms: ["Red patches with silvery scales", "Dry, cracked skin that may bleed", "Itching or burning", "Thickened or ridged nails"],
    precautions: ["Avoid known triggers (stress, alcohol)", "Keep skin moisturized", "Get moderate sun exposure", "Don't pick at plaques"],
    remedies: ["Coal tar or salicylic acid creams", "Vitamin D analog ointments", "Light therapy under supervision", "Omega-3 rich diet"],
    severity: "Moderate",
    seeDoctor: "Consult a dermatologist for proper diagnosis and prescription therapy.",
  },
  {
    id: "melanoma",
    name: "Melanoma (Suspected)",
    shortDescription: "Serious form of skin cancer arising from pigment-producing cells.",
    description:
      "Melanoma is the most dangerous form of skin cancer. Early detection is critical. Use the ABCDE rule: Asymmetry, Border, Color, Diameter, Evolving.",
    symptoms: ["New or changing mole", "Asymmetric shape", "Irregular borders", "Multiple colors", "Diameter > 6mm"],
    precautions: ["Use SPF 30+ sunscreen daily", "Avoid tanning beds", "Wear protective clothing", "Perform monthly self skin-checks"],
    remedies: ["No home remedy — requires medical evaluation", "Biopsy and possible surgical removal", "Follow-up imaging as advised"],
    severity: "Serious",
    seeDoctor: "Urgent: see a dermatologist immediately for any suspicious mole.",
  },
  {
    id: "ringworm",
    name: "Ringworm (Tinea)",
    shortDescription: "Contagious fungal infection forming ring-shaped rashes.",
    description:
      "Despite the name, ringworm is caused by a fungus. It spreads through skin contact and contaminated surfaces.",
    symptoms: ["Circular red rash with clearer center", "Itching", "Scaly, cracked skin", "Hair loss in affected area"],
    precautions: ["Keep skin clean and dry", "Don't share towels or clothing", "Wash bedding frequently", "Treat pets if infected"],
    remedies: ["OTC antifungal creams (clotrimazole, terbinafine)", "Apply for at least 2 weeks", "Garlic paste as a traditional aid", "Keep area exposed to air"],
    severity: "Mild",
    seeDoctor: "See a doctor if rash spreads or doesn't improve in 2 weeks.",
  },
  {
    id: "vitiligo",
    name: "Vitiligo",
    shortDescription: "Loss of skin pigment causing white patches.",
    description:
      "Vitiligo occurs when melanocytes are destroyed, leading to depigmented patches anywhere on the body. It is not contagious.",
    symptoms: ["Milky-white skin patches", "Premature graying of hair", "Loss of color in mouth/nose", "Symmetric pattern"],
    precautions: ["Use high-SPF sunscreen on patches", "Avoid skin trauma", "Manage stress levels", "Cover exposed patches outdoors"],
    remedies: ["Topical corticosteroids", "Narrowband UVB therapy", "Cosmetic camouflage creams", "Balanced diet rich in antioxidants"],
    severity: "Mild",
    seeDoctor: "Visit a dermatologist for treatment plans and emotional support.",
  },
];

// Placeholder AI: deterministic pick based on image hash, with a fake confidence.
export function predictDisease(seed: string): { disease: Disease; confidence: number } {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const disease = diseases[hash % diseases.length];
  const confidence = 72 + (hash % 24); // 72–95%
  return { disease, confidence };
}
