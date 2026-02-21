// Local rule-based medical assessment engine
// This replaces the AI SDK call with a comprehensive symptom-to-condition mapping system

interface ConditionMatch {
  disease: string
  intensity: "mild" | "moderate" | "severe" | "critical"
  description: string
  solutions: string[]
  precautions: string[]
  diet: string[]
  isEscalated: boolean
  relevantSpecialties: string[]
  matchScore: number
}

interface ConditionRule {
  disease: string
  triggerSymptoms: string[]
  requiredCount: number
  baseIntensity: "mild" | "moderate" | "severe" | "critical"
  escalationKeywords: string[]
  description: string
  solutions: string[]
  precautions: string[]
  diet: string[]
  relevantSpecialties: string[]
}

const CONDITIONS: ConditionRule[] = [
  {
    disease: "Common Cold / Upper Respiratory Infection",
    triggerSymptoms: ["cough", "runny nose", "sneezing", "sore throat", "fever", "congestion", "headache"],
    requiredCount: 2,
    baseIntensity: "mild",
    escalationKeywords: ["high fever", "difficulty breathing", "chest pain", "persistent", "blood in mucus"],
    description:
      "Based on your symptoms, this appears to be a common cold or upper respiratory tract infection. This is typically caused by a viral infection and is self-limiting, usually resolving within 7-10 days. The symptoms you described are consistent with inflammation of the nasal passages and throat.",
    solutions: [
      "Rest adequately and ensure 7-8 hours of sleep each night",
      "Stay well hydrated with warm fluids - water, herbal teas, and soups",
      "Use saline nasal spray to relieve congestion",
      "Over-the-counter antihistamines may help with runny nose (consult pharmacist)",
      "Paracetamol or ibuprofen for fever and body aches (as per recommended dosage)",
      "Gargle with warm salt water to soothe sore throat",
      "Use a humidifier to keep air moist",
    ],
    precautions: [
      "Avoid close contact with others to prevent spreading the infection",
      "Wash hands frequently with soap and water",
      "Cover mouth and nose when sneezing or coughing",
      "Avoid smoking and exposure to pollutants",
      "Do not take antibiotics without a doctor's prescription - antibiotics do not work on viruses",
      "Seek medical attention if fever persists beyond 3 days or worsens",
    ],
    diet: [
      "Warm soups and broths (chicken soup is particularly beneficial)",
      "Citrus fruits rich in Vitamin C - oranges, lemons, amla",
      "Ginger and turmeric tea with honey",
      "Light, easily digestible meals like khichdi, daliya",
      "Avoid cold beverages, fried foods, and dairy (may increase mucus)",
      "Include garlic and onions in meals for their antimicrobial properties",
    ],
    relevantSpecialties: ["General Medicine", "ENT", "Pulmonology"],
  },
  {
    disease: "Gastroenteritis / Digestive Disorder",
    triggerSymptoms: ["nausea", "vomiting", "diarrhea", "stomach pain", "abdominal pain", "bloating", "loss of appetite", "cramps"],
    requiredCount: 2,
    baseIntensity: "moderate",
    escalationKeywords: ["blood in stool", "severe dehydration", "persistent vomiting", "unable to keep water", "high fever"],
    description:
      "Your symptoms suggest gastroenteritis or a digestive system disorder. This condition involves inflammation of the stomach and intestines, commonly caused by viral or bacterial infection, food poisoning, or dietary triggers. Dehydration is the primary concern and must be managed carefully.",
    solutions: [
      "Oral Rehydration Solution (ORS) - drink frequently in small sips",
      "Clear liquid diet for 24 hours to rest the digestive system",
      "Gradually reintroduce bland foods (BRAT diet: bananas, rice, applesauce, toast)",
      "Probiotics may help restore gut flora balance",
      "Anti-emetic medication if vomiting is severe (consult a doctor first)",
      "Electrolyte-rich drinks to replenish lost minerals",
    ],
    precautions: [
      "Monitor for signs of dehydration: dry mouth, dark urine, dizziness",
      "Avoid self-medicating with anti-diarrheal drugs without medical advice",
      "Maintain strict hand hygiene to prevent spread",
      "Avoid preparing food for others during the illness",
      "Seek immediate medical attention if you notice blood in stool or vomit",
      "Rest as much as possible and avoid physical exertion",
    ],
    diet: [
      "Start with clear fluids: water, coconut water, clear broth",
      "BRAT diet: Bananas, Rice, Applesauce, Toast",
      "Boiled potatoes, plain khichdi, curd rice (once tolerated)",
      "Avoid spicy, oily, and fried foods for at least 5-7 days",
      "No caffeine, alcohol, or carbonated beverages",
      "Small, frequent meals rather than large portions",
    ],
    relevantSpecialties: ["Gastroenterology", "General Medicine"],
  },
  {
    disease: "Migraine / Tension Headache",
    triggerSymptoms: ["headache", "dizziness", "nausea", "sensitivity to light", "blurred vision", "fatigue", "neck pain"],
    requiredCount: 2,
    baseIntensity: "moderate",
    escalationKeywords: ["worst headache ever", "sudden onset", "numbness", "speech difficulty", "vision loss", "seizure"],
    description:
      "Your symptoms are indicative of a migraine or tension-type headache. Migraines involve recurrent, often debilitating headaches typically on one side, frequently accompanied by nausea and sensitivity to light or sound. Tension headaches present as a constant dull ache around the forehead. Both conditions are manageable with proper care.",
    solutions: [
      "Rest in a quiet, dark room during an episode",
      "Apply a cold compress or ice pack to the forehead or neck",
      "Over-the-counter pain relief: paracetamol or ibuprofen (early use is more effective)",
      "Identify and avoid personal triggers (stress, certain foods, irregular sleep)",
      "Maintain a headache diary to track patterns and triggers",
      "Practice relaxation techniques: deep breathing, progressive muscle relaxation",
      "Regular sleep schedule - aim for consistent bed and wake times",
    ],
    precautions: [
      "Seek emergency care for sudden, severe headache (thunderclap headache)",
      "Do not overuse painkillers - this can cause medication-overuse headaches",
      "Stay hydrated throughout the day",
      "Limit screen time and take regular breaks (20-20-20 rule)",
      "Get regular eye check-ups to rule out vision-related headaches",
      "Consult a neurologist if headaches occur more than 4 times per month",
    ],
    diet: [
      "Stay well hydrated - dehydration is a common trigger",
      "Magnesium-rich foods: spinach, almonds, avocado, dark chocolate",
      "Omega-3 fatty acids: fatty fish, walnuts, flaxseeds",
      "Avoid known triggers: aged cheese, processed meats, MSG, alcohol (especially red wine)",
      "Regular meal times - skipping meals can trigger headaches",
      "Ginger tea may help with nausea and has anti-inflammatory properties",
    ],
    relevantSpecialties: ["Neurology", "General Medicine"],
  },
  {
    disease: "Hypertension / Cardiovascular Concern",
    triggerSymptoms: ["chest pain", "shortness of breath", "dizziness", "heart palpitations", "headache", "fatigue", "swelling"],
    requiredCount: 2,
    baseIntensity: "severe",
    escalationKeywords: ["chest tightness", "radiating pain", "jaw pain", "arm pain", "profuse sweating", "fainting"],
    description:
      "Your symptoms raise concern for a cardiovascular condition, potentially hypertension (high blood pressure) or a related cardiac issue. These symptoms require careful evaluation by a cardiologist. Blood pressure monitoring and an ECG are strongly recommended. Please do not delay seeking professional medical evaluation.",
    solutions: [
      "Get blood pressure checked immediately at a pharmacy or clinic",
      "Schedule an ECG and cardiac evaluation with a cardiologist",
      "If prescribed, take antihypertensive medications as directed",
      "Regular blood pressure monitoring at home (morning and evening)",
      "Moderate exercise: 30 minutes of brisk walking, 5 days a week",
      "Stress management through meditation, yoga, or counseling",
      "Complete cardiac risk assessment with lipid profile and blood sugar tests",
    ],
    precautions: [
      "CALL EMERGENCY SERVICES IMMEDIATELY if you experience crushing chest pain, especially with sweating or radiating arm/jaw pain",
      "Do not ignore recurring chest discomfort or shortness of breath",
      "Reduce sodium intake to less than 2300mg per day",
      "Quit smoking immediately if applicable",
      "Limit alcohol consumption",
      "Avoid sudden strenuous physical activity without medical clearance",
      "Take all prescribed medications regularly - never skip doses",
    ],
    diet: [
      "DASH diet: rich in fruits, vegetables, whole grains, lean protein",
      "Reduce sodium: avoid processed foods, pickles, papad, excessive salt",
      "Increase potassium: bananas, sweet potatoes, spinach, yogurt",
      "Heart-healthy fats: olive oil, nuts, fatty fish (limit saturated fats)",
      "Whole grains: oats, brown rice, whole wheat chapati",
      "Avoid: fried foods, red meat, sugary drinks, excessive caffeine",
    ],
    relevantSpecialties: ["Cardiology", "General Medicine", "Emergency Medicine"],
  },
  {
    disease: "Musculoskeletal Pain / Joint Disorder",
    triggerSymptoms: ["joint pain", "back pain", "muscle ache", "stiffness", "swelling", "difficulty walking", "numbness"],
    requiredCount: 2,
    baseIntensity: "moderate",
    escalationKeywords: ["severe injury", "cannot move", "spine pain", "paralysis", "sudden weakness"],
    description:
      "Your symptoms suggest a musculoskeletal condition affecting your joints, muscles, or bones. This could range from simple muscle strain to conditions like arthritis, spondylitis, or disc-related issues. Proper diagnosis through physical examination and possibly imaging (X-ray, MRI) is recommended.",
    solutions: [
      "RICE method for acute pain: Rest, Ice, Compression, Elevation",
      "Over-the-counter anti-inflammatory medications (ibuprofen) for pain relief",
      "Gentle stretching and range-of-motion exercises once acute pain subsides",
      "Physiotherapy sessions for targeted rehabilitation",
      "Maintain good posture, especially during prolonged sitting",
      "Use ergonomic support: proper chair, lumbar support, correct desk height",
      "Consult an orthopedic specialist if pain persists beyond 2 weeks",
    ],
    precautions: [
      "Avoid heavy lifting or strenuous activity during acute pain",
      "Do not ignore persistent or worsening pain",
      "Seek immediate care for numbness, tingling, or weakness in limbs",
      "Apply heat for chronic muscle stiffness, ice for acute inflammation",
      "Avoid prolonged bed rest - gentle movement aids recovery",
      "Get proper footwear with adequate support",
    ],
    diet: [
      "Anti-inflammatory foods: turmeric milk (haldi doodh), ginger, berries",
      "Calcium-rich foods: milk, yogurt, paneer, ragi, sesame seeds",
      "Vitamin D: morning sunlight exposure (15-20 minutes), fatty fish, eggs",
      "Omega-3 rich foods: fish oil, walnuts, flaxseeds to reduce inflammation",
      "Protein for muscle repair: dal, eggs, chicken, soy",
      "Avoid: excessive sugar, processed foods, and excessive red meat",
    ],
    relevantSpecialties: ["Orthopedics", "Physiotherapy & Rehabilitation", "General Medicine"],
  },
  {
    disease: "Respiratory Infection / Bronchitis",
    triggerSymptoms: ["cough", "shortness of breath", "chest pain", "wheezing", "fever", "fatigue", "phlegm"],
    requiredCount: 3,
    baseIntensity: "moderate",
    escalationKeywords: ["blood in cough", "severe breathing difficulty", "blue lips", "oxygen saturation low", "unable to speak"],
    description:
      "Your symptoms point toward a respiratory infection, possibly bronchitis or a lower respiratory tract infection. This involves inflammation of the airways in the lungs. While often viral, bacterial infections may require antibiotic treatment. A chest X-ray and pulmonary function assessment may be needed.",
    solutions: [
      "Steam inhalation 2-3 times daily to loosen mucus",
      "Cough expectorants to help clear phlegm (consult pharmacist)",
      "Bronchodilator inhaler if wheezing is present (requires prescription)",
      "Complete rest to support immune recovery",
      "Warm fluids to soothe the respiratory tract",
      "If bacterial infection is suspected, consult doctor for appropriate antibiotics",
      "Pulse oximetry monitoring if shortness of breath is significant",
    ],
    precautions: [
      "Seek emergency care if breathing becomes severely difficult",
      "Monitor oxygen levels if possible (normal: 95-100%)",
      "Avoid smoking and secondhand smoke exposure",
      "Wear a mask to prevent spreading infection",
      "Keep the environment well-ventilated",
      "Complete the full course of any prescribed antibiotics",
    ],
    diet: [
      "Warm turmeric milk with a pinch of black pepper",
      "Honey and ginger tea (antibacterial and soothing)",
      "Warm soups and broths to keep hydrated",
      "Vitamin C rich fruits: guava, amla, oranges, kiwi",
      "Garlic (has natural antibiotic properties)",
      "Avoid cold foods and beverages, dairy if it increases mucus",
    ],
    relevantSpecialties: ["Pulmonology", "General Medicine", "ENT"],
  },
  {
    disease: "Skin Condition / Dermatitis",
    triggerSymptoms: ["rash", "skin irritation", "itching", "redness", "swelling", "skin lesions"],
    requiredCount: 2,
    baseIntensity: "mild",
    escalationKeywords: ["spreading rapidly", "fever with rash", "blisters", "difficulty breathing", "face swelling"],
    description:
      "Your symptoms indicate a dermatological condition, possibly dermatitis, allergic reaction, or a skin infection. Skin conditions can be caused by allergies, infections, autoimmune responses, or environmental irritants. A dermatologist can provide accurate diagnosis through physical examination and possibly skin tests.",
    solutions: [
      "Keep the affected area clean and dry",
      "Topical antihistamine cream or calamine lotion for itching relief",
      "Oral antihistamines for widespread allergic reactions",
      "Avoid scratching to prevent secondary infection",
      "Use mild, fragrance-free soap and moisturizers",
      "Consult a dermatologist for persistent or worsening conditions",
      "If allergic reaction is suspected, identify and avoid the trigger",
    ],
    precautions: [
      "Seek immediate care if rash is accompanied by difficulty breathing or face swelling (anaphylaxis)",
      "Do not apply random home remedies or steroid creams without medical advice",
      "Wear loose, cotton clothing to avoid irritation",
      "Avoid hot water baths - use lukewarm water",
      "Keep nails trimmed short to minimize damage from scratching",
      "Note any new products, foods, or environmental changes that may be triggers",
    ],
    diet: [
      "Anti-inflammatory foods: turmeric, green leafy vegetables, berries",
      "Probiotic-rich foods: yogurt, buttermilk to support gut-skin connection",
      "Hydration: at least 8-10 glasses of water daily",
      "Omega-3 fatty acids: flaxseeds, walnuts, fatty fish",
      "Avoid common triggers: spicy food, alcohol, processed foods",
      "Vitamin E rich foods: almonds, sunflower seeds, spinach",
    ],
    relevantSpecialties: ["Dermatology", "General Medicine"],
  },
  {
    disease: "Urinary Tract Infection (UTI)",
    triggerSymptoms: ["burning urination", "frequent urination", "lower abdominal pain", "fever", "back pain", "cloudy urine"],
    requiredCount: 2,
    baseIntensity: "moderate",
    escalationKeywords: ["blood in urine", "severe flank pain", "high fever", "chills", "vomiting"],
    description:
      "Your symptoms are consistent with a Urinary Tract Infection (UTI). This is a bacterial infection in the urinary system that can affect the bladder (cystitis) or kidneys (pyelonephritis). UTIs are common and treatable but should not be ignored as they can progress to serious kidney infections if left untreated.",
    solutions: [
      "Consult a doctor for urine culture and appropriate antibiotic prescription",
      "Drink plenty of water (2-3 liters daily) to flush out bacteria",
      "Complete the full course of prescribed antibiotics - do not stop early",
      "Cranberry juice or supplements may help prevent recurrence",
      "Over-the-counter pain relief for discomfort (paracetamol)",
      "Urinalysis and culture test to confirm diagnosis and identify bacteria",
    ],
    precautions: [
      "Seek urgent care if you develop high fever, severe back/flank pain, or blood in urine",
      "Do not self-prescribe antibiotics",
      "Maintain proper hygiene practices",
      "Urinate frequently - do not hold urine for long periods",
      "Wear cotton underwear and avoid tight-fitting clothing",
      "Wipe front to back to prevent bacterial spread",
    ],
    diet: [
      "Increase water intake significantly - aim for clear/light yellow urine",
      "Cranberry juice (unsweetened) or cranberry supplements",
      "Probiotic-rich foods: yogurt, kefir",
      "Vitamin C rich foods to acidify urine: amla, lemon, oranges",
      "Avoid: caffeine, alcohol, spicy foods, and artificial sweeteners",
      "Coconut water for hydration and natural antibacterial properties",
    ],
    relevantSpecialties: ["Urology", "Nephrology", "General Medicine"],
  },
  {
    disease: "Diabetes / Blood Sugar Imbalance",
    triggerSymptoms: ["frequent urination", "excessive thirst", "fatigue", "blurred vision", "weight loss", "slow healing", "numbness"],
    requiredCount: 3,
    baseIntensity: "severe",
    escalationKeywords: ["fruity breath", "confusion", "unconsciousness", "rapid breathing", "very high sugar"],
    description:
      "Multiple symptoms you describe are associated with diabetes mellitus or significant blood sugar imbalance. This is a metabolic condition where the body either does not produce enough insulin or cannot effectively use it. Early detection and management are crucial to prevent serious complications. Immediate blood glucose testing is strongly recommended.",
    solutions: [
      "Get fasting blood glucose and HbA1c tests done immediately",
      "Consult an endocrinologist or diabetologist for comprehensive evaluation",
      "Regular blood sugar monitoring (fasting and post-meal)",
      "If diagnosed, follow medication regimen strictly",
      "Regular physical activity: 30-45 minutes of moderate exercise daily",
      "Weight management through balanced diet and exercise",
      "Annual screening for complications: eyes, kidneys, feet, heart",
    ],
    precautions: [
      "Seek emergency care for extremely high/low blood sugar symptoms",
      "Never skip prescribed diabetes medication or insulin",
      "Check feet daily for cuts, sores, or numbness",
      "Regular eye examinations (diabetic retinopathy screening)",
      "Carry glucose tablets or candy for hypoglycemia emergencies",
      "Inform all healthcare providers about your diabetes status",
      "Get regular kidney function tests",
    ],
    diet: [
      "Low glycemic index foods: whole grains, vegetables, legumes",
      "Small, frequent meals at regular intervals (do not skip meals)",
      "Complex carbs: oats, brown rice, whole wheat roti, millets (ragi, jowar)",
      "High-fiber foods: vegetables, salads, beans, flaxseeds",
      "Lean proteins: fish, chicken, paneer, dal, sprouts",
      "Strictly avoid: sugar, white rice in excess, maida, sugary drinks, fruit juices",
      "Portion control: use smaller plates, measure portions initially",
    ],
    relevantSpecialties: ["General Medicine", "Nephrology"],
  },
  {
    disease: "Anxiety / Stress-Related Disorder",
    triggerSymptoms: ["anxiety", "insomnia", "heart palpitations", "fatigue", "headache", "muscle tension", "difficulty concentrating", "irritability"],
    requiredCount: 2,
    baseIntensity: "moderate",
    escalationKeywords: ["suicidal thoughts", "panic attack", "self-harm", "unable to function", "severe depression"],
    description:
      "Your symptoms suggest an anxiety or stress-related condition. This is a common mental health concern that manifests through both psychological and physical symptoms. Stress and anxiety can significantly impact quality of life but are highly treatable with proper support and intervention. You are not alone, and seeking help is a sign of strength.",
    solutions: [
      "Practice deep breathing exercises: 4-7-8 technique (inhale 4s, hold 7s, exhale 8s)",
      "Regular physical exercise - even 20 minutes of walking helps reduce anxiety",
      "Establish a consistent sleep routine (sleep hygiene)",
      "Mindfulness meditation: start with 5-10 minutes daily",
      "Limit caffeine and alcohol intake",
      "Talk to a mental health professional - therapy (CBT) is highly effective",
      "Progressive muscle relaxation before bedtime",
      "Journaling to process thoughts and emotions",
    ],
    precautions: [
      "If you experience thoughts of self-harm, contact a helpline immediately: iCall (9152987821), Vandrevala Foundation (1860 2662 345)",
      "Do not self-medicate with sedatives or alcohol",
      "Avoid isolation - maintain social connections",
      "Reduce exposure to triggering news or social media",
      "Inform a trusted person about your mental state",
      "Follow up regularly with a mental health professional",
    ],
    diet: [
      "Magnesium-rich foods: dark chocolate, nuts, bananas, spinach",
      "Complex carbohydrates for serotonin production: whole grains, oats",
      "Omega-3 fatty acids: walnuts, flaxseeds, fatty fish",
      "Chamomile tea, ashwagandha supplement (consult doctor first)",
      "Probiotic-rich foods: the gut-brain connection is significant",
      "Avoid excessive caffeine, sugar, processed foods, and alcohol",
    ],
    relevantSpecialties: ["General Medicine", "Pediatrics"],
  },
  {
    disease: "Allergic Reaction / Seasonal Allergy",
    triggerSymptoms: ["sneezing", "runny nose", "itching", "watery eyes", "rash", "swelling", "congestion"],
    requiredCount: 3,
    baseIntensity: "mild",
    escalationKeywords: ["throat swelling", "difficulty breathing", "face swelling", "anaphylaxis", "tongue swelling"],
    description:
      "Your symptoms are consistent with an allergic reaction, possibly seasonal allergies (allergic rhinitis) or contact allergy. Allergies occur when the immune system overreacts to harmless substances. While usually manageable, severe allergic reactions require immediate medical attention.",
    solutions: [
      "Identify and avoid the allergen if possible",
      "Over-the-counter antihistamines (cetirizine, loratadine) for symptom relief",
      "Nasal corticosteroid spray for persistent nasal symptoms",
      "Saline nasal rinse to clear allergens from nasal passages",
      "Keep windows closed during high pollen days",
      "Allergy testing to identify specific triggers",
      "Consider immunotherapy (allergy shots) for long-term management",
    ],
    precautions: [
      "Carry an epinephrine auto-injector if you have known severe allergies",
      "SEEK EMERGENCY CARE immediately for throat/tongue swelling or difficulty breathing",
      "Wear a medical alert bracelet if you have severe allergies",
      "Shower after outdoor activities during allergy season",
      "Use HEPA air filters at home",
      "Read food labels carefully if you have food allergies",
    ],
    diet: [
      "Local honey (may help with seasonal pollen allergies)",
      "Anti-inflammatory foods: turmeric, ginger, garlic, onions",
      "Vitamin C-rich foods: citrus fruits, bell peppers, guava",
      "Quercetin-rich foods: apples, berries, onions, green tea",
      "Probiotic foods: yogurt, kefir for immune system support",
      "Avoid known food allergens and cross-reactive foods",
    ],
    relevantSpecialties: ["General Medicine", "ENT", "Dermatology"],
  },
  {
    disease: "Fever of Unknown Origin / Viral Infection",
    triggerSymptoms: ["fever", "body ache", "fatigue", "chills", "weakness", "loss of appetite", "sweating"],
    requiredCount: 2,
    baseIntensity: "moderate",
    escalationKeywords: ["very high fever", "confusion", "stiff neck", "seizure", "rash", "persistent fever"],
    description:
      "Your symptoms suggest a viral infection presenting with fever and associated systemic symptoms. Most viral fevers resolve within 5-7 days with supportive care. However, persistent or high-grade fever requires proper medical evaluation to rule out conditions like dengue, typhoid, or malaria, especially in this region.",
    solutions: [
      "Paracetamol for fever management (follow recommended dosage, every 6-8 hours)",
      "Complete bed rest to conserve energy for recovery",
      "Adequate fluid intake: at least 2-3 liters daily",
      "Tepid sponging if fever is high (do not use cold water)",
      "Blood tests recommended: CBC, dengue NS1/IgM, Widal test, malarial parasite",
      "Monitor temperature regularly (every 4-6 hours)",
      "Consult a doctor if fever persists beyond 3 days",
    ],
    precautions: [
      "Seek immediate medical care for fever above 103 F (39.4 C)",
      "DO NOT take aspirin - especially important in dengue-endemic areas",
      "Watch for warning signs: severe abdominal pain, persistent vomiting, bleeding",
      "Monitor for rash development or rapid platelet drop",
      "Stay in mosquito-protected environments (use nets, repellents)",
      "Do not self-medicate with antibiotics",
    ],
    diet: [
      "Light, easily digestible foods: khichdi, daliya, rice kanji",
      "Warm soups and broths for nutrition and hydration",
      "Fresh fruit juices: papaya (especially leaf extract for platelets), pomegranate",
      "Coconut water for electrolyte balance",
      "Easily tolerated proteins: boiled eggs, steamed fish, moong dal",
      "Avoid heavy, oily, and spicy foods during illness",
    ],
    relevantSpecialties: ["General Medicine", "Pediatrics", "Emergency Medicine"],
  },
]

function normalizeSymptom(symptom: string): string {
  return symptom.toLowerCase().trim()
}

function calculateMatchScore(
  symptoms: string[],
  description: string,
  condition: ConditionRule
): { score: number; isEscalated: boolean; adjustedIntensity: "mild" | "moderate" | "severe" | "critical" } {
  const normalizedSymptoms = symptoms.map(normalizeSymptom)
  const normalizedDescription = description.toLowerCase()

  // Count matching symptoms
  let matchCount = 0
  for (const trigger of condition.triggerSymptoms) {
    const triggerLower = trigger.toLowerCase()
    if (
      normalizedSymptoms.some(
        (s) =>
          s.includes(triggerLower) ||
          triggerLower.includes(s) ||
          normalizedDescription.includes(triggerLower)
      )
    ) {
      matchCount++
    }
  }

  // Check description for additional symptom mentions
  for (const trigger of condition.triggerSymptoms) {
    if (
      normalizedDescription.includes(trigger.toLowerCase()) &&
      !normalizedSymptoms.some(
        (s) => s.includes(trigger.toLowerCase()) || trigger.toLowerCase().includes(s)
      )
    ) {
      matchCount += 0.5
    }
  }

  // Check for escalation keywords in description
  let isEscalated = false
  let escalationScore = 0
  for (const keyword of condition.escalationKeywords) {
    if (normalizedDescription.includes(keyword.toLowerCase())) {
      isEscalated = true
      escalationScore++
    }
  }

  // Duration-based escalation
  const durationPatterns = [
    /more than (\d+) weeks/i,
    /(\d+) weeks/i,
    /chronic/i,
    /persistent/i,
    /long time/i,
    /months/i,
  ]
  for (const pattern of durationPatterns) {
    if (pattern.test(normalizedDescription)) {
      escalationScore += 0.5
    }
  }

  // Adjust intensity based on escalation
  const intensityLevels: Array<"mild" | "moderate" | "severe" | "critical"> = [
    "mild",
    "moderate",
    "severe",
    "critical",
  ]
  let intensityIndex = intensityLevels.indexOf(condition.baseIntensity)
  if (escalationScore >= 2) intensityIndex = Math.min(intensityIndex + 2, 3)
  else if (escalationScore >= 1) intensityIndex = Math.min(intensityIndex + 1, 3)
  if (isEscalated && intensityIndex < 2) intensityIndex = 2

  const score = matchCount / condition.requiredCount

  return {
    score,
    isEscalated,
    adjustedIntensity: intensityLevels[intensityIndex],
  }
}

export function analyzeSymptoms(
  symptoms: string[],
  symptomDescription: string,
  pastPrescriptions: string,
  bloodWork: string,
  reports: string
): {
  disease: string
  intensity: "mild" | "moderate" | "severe" | "critical"
  description: string
  solutions: string[]
  precautions: string[]
  diet: string[]
  isEscalated: boolean
  relevantSpecialties: string[]
} {
  const allText = `${symptomDescription} ${pastPrescriptions} ${bloodWork} ${reports}`.toLowerCase()

  const matches: ConditionMatch[] = []

  for (const condition of CONDITIONS) {
    const { score, isEscalated, adjustedIntensity } = calculateMatchScore(
      symptoms,
      allText,
      condition
    )

    if (score >= 1) {
      matches.push({
        disease: condition.disease,
        intensity: adjustedIntensity,
        description: condition.description,
        solutions: condition.solutions,
        precautions: condition.precautions,
        diet: condition.diet,
        isEscalated,
        relevantSpecialties: condition.relevantSpecialties,
        matchScore: score,
      })
    }
  }

  // Sort by match score
  matches.sort((a, b) => b.matchScore - a.matchScore)

  if (matches.length > 0) {
    const best = matches[0]

    // If multiple conditions match, add a note
    let description = best.description
    if (matches.length > 1) {
      const others = matches
        .slice(1, 3)
        .map((m) => m.disease)
        .join(", ")
      description += `\n\nNote: Some of your symptoms may also be associated with: ${others}. A comprehensive medical evaluation is recommended to differentiate between these conditions.`
    }

    // Add context from prescriptions/bloodwork if provided
    if (pastPrescriptions && pastPrescriptions.trim() !== "None provided" && pastPrescriptions.trim() !== "") {
      description += "\n\nYour past prescriptions have been noted and should be shared with the consulting physician to avoid drug interactions and inform treatment decisions."
    }
    if (bloodWork && bloodWork.trim() !== "None provided" && bloodWork.trim() !== "") {
      description += "\n\nYour blood work results have been considered in this assessment. A follow-up blood test may be recommended to track changes."
    }

    return {
      disease: best.disease,
      intensity: best.intensity,
      description,
      solutions: best.solutions,
      precautions: best.precautions,
      diet: best.diet,
      isEscalated: best.isEscalated,
      relevantSpecialties: best.relevantSpecialties,
    }
  }

  // Fallback: general health assessment
  return {
    disease: "General Health Concern",
    intensity: "mild",
    description:
      "Based on the symptoms described, our assessment engine was unable to pinpoint a specific condition with high confidence. This does not mean your symptoms are not significant. We strongly recommend consulting a general physician who can perform a thorough physical examination, order appropriate diagnostic tests, and provide an accurate diagnosis.\n\nMany conditions share overlapping symptoms, and a face-to-face medical evaluation is essential for accurate diagnosis.",
    solutions: [
      "Schedule an appointment with a General Physician for comprehensive evaluation",
      "Get basic blood work done: Complete Blood Count (CBC), Blood Sugar, Thyroid Profile",
      "Maintain a symptom diary noting when symptoms occur and their severity",
      "Ensure adequate rest, hydration, and balanced nutrition",
      "Monitor your vital signs: temperature, blood pressure, pulse rate",
      "Follow up if symptoms persist or worsen within 3-5 days",
    ],
    precautions: [
      "Seek emergency medical care if symptoms suddenly worsen",
      "Do not self-medicate with antibiotics or strong medications",
      "Keep a record of all medications currently being taken",
      "Inform the doctor about any allergies or existing conditions",
      "Maintain proper hygiene and a healthy lifestyle",
      "Get adequate sleep (7-8 hours) to support immune function",
    ],
    diet: [
      "Balanced diet with all food groups: proteins, carbs, healthy fats, vitamins",
      "Fresh fruits and vegetables daily (at least 5 servings)",
      "Adequate hydration: 2-3 liters of water daily",
      "Whole grains, lean proteins, and healthy fats",
      "Avoid processed foods, excessive sugar, and junk food",
      "Include immune-boosting foods: turmeric, ginger, garlic, citrus fruits",
    ],
    isEscalated: false,
    relevantSpecialties: ["General Medicine"],
  }
}
