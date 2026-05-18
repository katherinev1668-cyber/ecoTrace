/* ── EcoTrace App Logic ── */

/* ── Product Database ── */
const PRODUCT_DB = {
  "coca-cola classic": {
    productName: "Coca-Cola Classic",
    brand: "The Coca-Cola Company — Global beverage giant",
    ecoScore: 34,
    summary: "Coca-Cola's single-use plastic bottles and high sugar-water processing contribute to significant environmental impact. The company has pledged sustainability improvements but progress is slow.",
    co2kg: 3.7,
    waterLiters: 1920,
    recyclable: "Partial",
    laborScore: 52,
    packagingScore: 38,
    ingredientScore: 30,
    carbonScore: 35,
    breakdown: [
      { aspect: "Carbon footprint", detail: "High emissions from global distribution and refrigeration", rating: "bad" },
      { aspect: "Packaging", detail: "PET plastic bottles — recyclable but often not recycled", rating: "warn" },
      { aspect: "Labor practices", detail: "Some supply chain controversies in developing regions", rating: "warn" },
      { aspect: "Water usage", detail: "Extremely high water consumption in production", rating: "bad" },
      { aspect: "Chemical safety", detail: "Contains phosphoric acid and caramel coloring", rating: "warn" }
    ],
    alternatives: [
      { name: "Olipop Vintage Cola", score: 72, grade: "B", reason: "Plant-based ingredients, recyclable aluminum can" },
      { name: "Belu Sparkling Water", score: 85, grade: "A", reason: "Carbon-neutral, profits fund water projects" },
      { name: "Fever-Tree Cola", score: 64, grade: "B", reason: "Natural ingredients, glass bottle packaging" }
    ]
  },

  "patagonia fleece jacket": {
    productName: "Patagonia Better Sweater Fleece Jacket",
    brand: "Patagonia — Certified B Corporation",
    ecoScore: 82,
    summary: "Patagonia leads the outdoor industry in sustainability with recycled materials, fair labor practices, and environmental activism. Their fleece uses recycled polyester from plastic bottles.",
    co2kg: 1.2,
    waterLiters: 340,
    recyclable: "Yes",
    laborScore: 90,
    packagingScore: 85,
    ingredientScore: 78,
    carbonScore: 80,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Carbon-neutral since 2025, offset programs in place", rating: "good" },
      { aspect: "Packaging", detail: "100% recycled and recyclable packaging materials", rating: "good" },
      { aspect: "Labor practices", detail: "Fair Trade Certified, transparent supply chain", rating: "good" },
      { aspect: "Water usage", detail: "Below industry average for textile manufacturing", rating: "good" },
      { aspect: "Chemical safety", detail: "Bluesign-approved materials, PFAS-free", rating: "good" }
    ],
    alternatives: [
      { name: "Cotopaxi Teca Fleece", score: 78, grade: "B", reason: "Uses remnant fabric to reduce waste" },
      { name: "prAna Polar Fleece", score: 75, grade: "B", reason: "Fair Trade, organic cotton blend options" },
      { name: "Toad&Co Telluride Fleece", score: 73, grade: "B", reason: "Sustainable materials, 1% for the Planet member" }
    ]
  },

  "tide laundry detergent": {
    productName: "Tide Original Liquid Laundry Detergent",
    brand: "Procter & Gamble — Consumer goods multinational",
    ecoScore: 41,
    summary: "Tide uses petroleum-based surfactants and comes in non-recyclable mixed-plastic packaging. P&G has made some progress on concentrated formulas but chemical concerns remain.",
    co2kg: 2.8,
    waterLiters: 1100,
    recyclable: "No",
    laborScore: 60,
    packagingScore: 30,
    ingredientScore: 35,
    carbonScore: 42,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Moderate emissions from petrochemical production", rating: "warn" },
      { aspect: "Packaging", detail: "Mixed plastic containers rarely accepted for recycling", rating: "bad" },
      { aspect: "Labor practices", detail: "Standard corporate practices, some auditing gaps", rating: "warn" },
      { aspect: "Water usage", detail: "High water use in ingredient manufacturing", rating: "bad" },
      { aspect: "Chemical safety", detail: "Contains synthetic fragrances and optical brighteners", rating: "warn" }
    ],
    alternatives: [
      { name: "Blueland Laundry Tablets", score: 84, grade: "A", reason: "Zero-waste, refillable system, plant-based" },
      { name: "Seventh Generation Free & Clear", score: 74, grade: "B", reason: "Plant-based formula, USDA certified biobased" },
      { name: "Earth Breeze Laundry Sheets", score: 79, grade: "B", reason: "Plastic-free packaging, biodegradable formula" }
    ]
  },

  "lay's potato chips": {
    productName: "Lay's Classic Potato Chips",
    brand: "Frito-Lay / PepsiCo — Snack food leader",
    ecoScore: 37,
    summary: "Lay's uses conventionally farmed potatoes and multi-layer foil packaging that is not recyclable. The high-heat frying process and global distribution add significant carbon emissions.",
    co2kg: 2.5,
    waterLiters: 780,
    recyclable: "No",
    laborScore: 55,
    packagingScore: 22,
    ingredientScore: 40,
    carbonScore: 38,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Industrial frying and shipping contribute to emissions", rating: "bad" },
      { aspect: "Packaging", detail: "Multi-layer foil bags are not recyclable curbside", rating: "bad" },
      { aspect: "Labor practices", detail: "Large-scale farming with some sustainability pledges", rating: "warn" },
      { aspect: "Water usage", detail: "Moderate water use for potato agriculture and processing", rating: "warn" },
      { aspect: "Chemical safety", detail: "Contains palm oil and artificial flavoring agents", rating: "warn" }
    ],
    alternatives: [
      { name: "Jackson's Sweet Potato Chips", score: 68, grade: "B", reason: "Coconut oil, non-GMO, compostable bags" },
      { name: "Siete Kettle Cooked Chips", score: 65, grade: "B", reason: "Avocado oil, grain-free, family-owned" },
      { name: "Lesser Evil Paleo Puffs", score: 72, grade: "B", reason: "Organic, compostable packaging, B Corp certified" }
    ]
  },

  "iphone 15": {
    productName: "Apple iPhone 15",
    brand: "Apple Inc. — Consumer electronics leader",
    ecoScore: 52,
    summary: "Apple has made meaningful progress with recycled materials and renewable energy, but rare earth mineral mining impacts and e-waste concerns lower the overall score.",
    co2kg: 68,
    waterLiters: 12000,
    recyclable: "Partial",
    laborScore: 55,
    packagingScore: 72,
    ingredientScore: 48,
    carbonScore: 50,
    breakdown: [
      { aspect: "Carbon footprint", detail: "68 kg CO2e lifecycle — Apple's lowest yet, but still significant", rating: "warn" },
      { aspect: "Packaging", detail: "Fiber-based packaging, no plastic wrapping", rating: "good" },
      { aspect: "Labor practices", detail: "Improved auditing, some supplier concerns persist", rating: "warn" },
      { aspect: "Water usage", detail: "Chip manufacturing and mining use significant water", rating: "bad" },
      { aspect: "Chemical safety", detail: "Mercury, BFR, and PVC free — industry leading", rating: "good" }
    ],
    alternatives: [
      { name: "Fairphone 5", score: 80, grade: "A", reason: "Modular, repairable, fair-trade minerals" },
      { name: "Refurbished iPhone 14", score: 78, grade: "B", reason: "Extends device life, avoids new manufacturing" },
      { name: "Shift Phone 8", score: 70, grade: "B", reason: "Repairable design, conflict-free supply chain" }
    ]
  },

  "dove soap": {
    productName: "Dove Beauty Bar",
    brand: "Unilever — Personal care giant",
    ecoScore: 55,
    summary: "Dove has committed to 100% recycled packaging by 2025 and reduced plastic use. However, palm oil sourcing and chemical ingredients remain areas of concern.",
    co2kg: 0.8,
    waterLiters: 420,
    recyclable: "Partial",
    laborScore: 62,
    packagingScore: 60,
    ingredientScore: 50,
    carbonScore: 58,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Relatively low emissions for personal care products", rating: "good" },
      { aspect: "Packaging", detail: "Cardboard box is recyclable, some plastic film used", rating: "warn" },
      { aspect: "Labor practices", detail: "Unilever sustainability program, some supply chain gaps", rating: "warn" },
      { aspect: "Water usage", detail: "Moderate water use in production", rating: "warn" },
      { aspect: "Chemical safety", detail: "Contains synthetic fragrances and sodium lauroyl isethionate", rating: "warn" }
    ],
    alternatives: [
      { name: "Dr. Bronner's Pure Castile Bar", score: 88, grade: "A", reason: "Organic, fair-trade, minimal packaging" },
      { name: "Ethique Eco-Friendly Bar", score: 85, grade: "A", reason: "Zero-waste, compostable, carbon-neutral" },
      { name: "Meow Meow Tweet Bar Soap", score: 78, grade: "B", reason: "Vegan, small-batch, plastic-free" }
    ]
  },

  "nestle water": {
    productName: "Nestle Pure Life Water",
    brand: "Nestle (now BlueTriton Brands) — Bottled water giant",
    ecoScore: 25,
    summary: "Single-use plastic water bottles have one of the worst environmental profiles in consumer goods. Water extraction practices and plastic pollution are major concerns.",
    co2kg: 0.3,
    waterLiters: 2.2,
    recyclable: "Yes",
    laborScore: 45,
    packagingScore: 20,
    ingredientScore: 70,
    carbonScore: 30,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Plastic production and transportation drive emissions", rating: "warn" },
      { aspect: "Packaging", detail: "PET plastic — recyclable but 75% end up in landfill", rating: "bad" },
      { aspect: "Labor practices", detail: "Water rights controversies in multiple communities", rating: "bad" },
      { aspect: "Water usage", detail: "Water extraction from community aquifers raises concerns", rating: "bad" },
      { aspect: "Chemical safety", detail: "Purified water meets safety standards", rating: "good" }
    ],
    alternatives: [
      { name: "Reusable Water Bottle + Filter", score: 95, grade: "A", reason: "Eliminates single-use plastic entirely" },
      { name: "Boxed Water", score: 68, grade: "B", reason: "76% plant-based carton, lower plastic content" },
      { name: "Liquid Death Mountain Water", score: 72, grade: "B", reason: "Aluminum can is infinitely recyclable" }
    ]
  },

  "nike shoes": {
    productName: "Nike Air Force 1",
    brand: "Nike Inc. — Global athletic brand",
    ecoScore: 45,
    summary: "Nike has introduced Move to Zero sustainability initiatives and recycled materials in some lines, but traditional shoe manufacturing remains resource-intensive with concerns about overseas labor.",
    co2kg: 13.5,
    waterLiters: 2800,
    recyclable: "No",
    laborScore: 48,
    packagingScore: 55,
    ingredientScore: 42,
    carbonScore: 44,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Leather and rubber processing generate significant emissions", rating: "bad" },
      { aspect: "Packaging", detail: "Recyclable shoebox, some plastic wrapping inside", rating: "warn" },
      { aspect: "Labor practices", detail: "Improved but ongoing criticism of factory conditions", rating: "warn" },
      { aspect: "Water usage", detail: "Leather tanning requires substantial water resources", rating: "bad" },
      { aspect: "Chemical safety", detail: "Adhesives and dyes contain VOCs and solvents", rating: "warn" }
    ],
    alternatives: [
      { name: "Allbirds Tree Runners", score: 78, grade: "B", reason: "Carbon-neutral, eucalyptus fiber, sugarcane sole" },
      { name: "Veja Campo Sneakers", score: 76, grade: "B", reason: "Fair-trade rubber, organic cotton, transparent supply chain" },
      { name: "Cariuma IBI Sneakers", score: 74, grade: "B", reason: "Bamboo knit, sugarcane, plants 2 trees per pair" }
    ]
  },

  "starbucks coffee": {
    productName: "Starbucks Pike Place Roast",
    brand: "Starbucks Corporation — Global coffee chain",
    ecoScore: 48,
    summary: "Starbucks has invested in ethically sourced coffee through C.A.F.E. Practices but single-use cup waste and the carbon footprint of global coffee supply chains remain significant issues.",
    co2kg: 4.5,
    waterLiters: 2400,
    recyclable: "Partial",
    laborScore: 65,
    packagingScore: 35,
    ingredientScore: 58,
    carbonScore: 45,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Coffee farming, roasting, and global shipping contribute heavily", rating: "bad" },
      { aspect: "Packaging", detail: "Lined paper cups are difficult to recycle in most facilities", rating: "warn" },
      { aspect: "Labor practices", detail: "C.A.F.E. Practices program covers 99% of coffee sourcing", rating: "good" },
      { aspect: "Water usage", detail: "Coffee cultivation is water-intensive (2,400L per kg)", rating: "bad" },
      { aspect: "Chemical safety", detail: "No harmful chemical concerns in final product", rating: "good" }
    ],
    alternatives: [
      { name: "Counter Culture Coffee", score: 78, grade: "B", reason: "Direct trade, carbon-neutral roasting, compostable bags" },
      { name: "Larry's Coffee", score: 82, grade: "A", reason: "100% organic, fair-trade, solar-powered roaster" },
      { name: "Grounds for Change", score: 80, grade: "A", reason: "Certified organic, fair-trade, carbon-free shipping" }
    ]
  },

  "zara t-shirt": {
    productName: "Zara Basic Cotton T-Shirt",
    brand: "Inditex / Zara — Fast fashion retailer",
    ecoScore: 30,
    summary: "Fast fashion's short product lifecycle, conventional cotton farming, and overseas manufacturing result in significant environmental impact despite Zara's Join Life sustainability pledges.",
    co2kg: 6.5,
    waterLiters: 2700,
    recyclable: "Partial",
    laborScore: 40,
    packagingScore: 45,
    ingredientScore: 32,
    carbonScore: 28,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Fast fashion model drives frequent production and shipping", rating: "bad" },
      { aspect: "Packaging", detail: "Recyclable bags available, but excessive individual wrapping", rating: "warn" },
      { aspect: "Labor practices", detail: "Some transparency improvements, but supplier audits lack depth", rating: "bad" },
      { aspect: "Water usage", detail: "Conventional cotton uses massive water (2,700L per shirt)", rating: "bad" },
      { aspect: "Chemical safety", detail: "Dyes and finishing chemicals pose environmental risk", rating: "warn" }
    ],
    alternatives: [
      { name: "Pact Organic Cotton Tee", score: 80, grade: "A", reason: "GOTS certified organic, Fair Trade factory" },
      { name: "Kotn Essential T-Shirt", score: 76, grade: "B", reason: "Egyptian cotton, transparent supply chain, B Corp" },
      { name: "Colorful Standard Classic Tee", score: 74, grade: "B", reason: "100% organic, carbon-neutral, OEKO-TEX certified" }
    ]
  },

  "amazon echo": {
    productName: "Amazon Echo (5th Gen)",
    brand: "Amazon — E-commerce and technology company",
    ecoScore: 38,
    summary: "Smart speakers contain rare earth minerals and plastics with limited repairability. Amazon has committed to using recycled materials but e-waste concerns and data center energy usage impact the score.",
    co2kg: 22,
    waterLiters: 5200,
    recyclable: "Partial",
    laborScore: 45,
    packagingScore: 55,
    ingredientScore: 35,
    carbonScore: 40,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Manufacturing, cloud computing, and shipping drive high emissions", rating: "bad" },
      { aspect: "Packaging", detail: "Frustration-free packaging with recycled materials", rating: "warn" },
      { aspect: "Labor practices", detail: "Warehouse labor controversies and supplier concerns", rating: "bad" },
      { aspect: "Water usage", detail: "Chip manufacturing requires significant water resources", rating: "bad" },
      { aspect: "Chemical safety", detail: "Contains flame retardants and plastic housing", rating: "warn" }
    ],
    alternatives: [
      { name: "Sonos Era 100", score: 58, grade: "C", reason: "Longer product lifecycle, repairable design" },
      { name: "Used/Refurbished Echo", score: 70, grade: "B", reason: "Extends device life, avoids new manufacturing" },
      { name: "Bose Home Speaker 300", score: 55, grade: "C", reason: "Durable build quality, longer product support" }
    ]
  },

  "h&m jeans": {
    productName: "H&M Regular Fit Jeans",
    brand: "H&M Group — Fast fashion retailer",
    ecoScore: 33,
    summary: "Conventional denim production is one of the most water and chemical-intensive processes in fashion. H&M's Conscious line shows effort but the core fast fashion model undermines sustainability.",
    co2kg: 8.2,
    waterLiters: 7500,
    recyclable: "Partial",
    laborScore: 42,
    packagingScore: 40,
    ingredientScore: 30,
    carbonScore: 32,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Denim weaving, dyeing, and distressing are energy-intensive", rating: "bad" },
      { aspect: "Packaging", detail: "Recyclable shipping bags, but excessive in-store plastic", rating: "warn" },
      { aspect: "Labor practices", detail: "Living wage commitments not fully met across suppliers", rating: "bad" },
      { aspect: "Water usage", detail: "Traditional denim uses ~7,500 liters per pair", rating: "bad" },
      { aspect: "Chemical safety", detail: "Indigo dye and finishing chemicals pollute waterways", rating: "bad" }
    ],
    alternatives: [
      { name: "Nudie Jeans", score: 78, grade: "B", reason: "Organic cotton, free repairs forever, transparent production" },
      { name: "Outerknown SEA Jeans", score: 76, grade: "B", reason: "Organic cotton, Fair Trade, 100% recyclable denim" },
      { name: "Everlane Denim", score: 70, grade: "B", reason: "Radical transparency, ethical factories, recycled cotton blend" }
    ]
  }
};

/* ── Category Defaults for Unknown Products ── */
const CATEGORIES = {
  food: {
    co2kg: 2.0, waterLiters: 800, laborScore: 55, packagingScore: 45, ingredientScore: 50, carbonScore: 48,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Average emissions for food category products", rating: "warn" },
      { aspect: "Packaging", detail: "Mix of recyclable and non-recyclable materials", rating: "warn" },
      { aspect: "Labor practices", detail: "Industry standard practices apply", rating: "warn" },
      { aspect: "Water usage", detail: "Moderate water use in food production", rating: "warn" },
      { aspect: "Chemical safety", detail: "Meets regulatory safety standards", rating: "good" }
    ],
    alternatives: [
      { name: "Local Organic Alternative", score: 78, grade: "B", reason: "Locally sourced, organic certification" },
      { name: "Farmers Market Option", score: 82, grade: "A", reason: "Zero transport emissions, seasonal produce" },
      { name: "Bulk Store Purchase", score: 75, grade: "B", reason: "Zero packaging waste, bring your own container" }
    ]
  },
  beverage: {
    co2kg: 1.5, waterLiters: 600, laborScore: 52, packagingScore: 40, ingredientScore: 55, carbonScore: 45,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Moderate emissions from production and refrigeration", rating: "warn" },
      { aspect: "Packaging", detail: "Single-use containers common in the category", rating: "warn" },
      { aspect: "Labor practices", detail: "Varies by brand and sourcing region", rating: "warn" },
      { aspect: "Water usage", detail: "High water use for beverage production", rating: "bad" },
      { aspect: "Chemical safety", detail: "Meets food safety regulations", rating: "good" }
    ],
    alternatives: [
      { name: "Tap Water + Filter", score: 95, grade: "A", reason: "Eliminates packaging waste entirely" },
      { name: "Locally Brewed Option", score: 72, grade: "B", reason: "Reduced transport, supports local economy" },
      { name: "Concentrated Mix", score: 68, grade: "B", reason: "Less packaging per serving, lower transport impact" }
    ]
  },
  clothing: {
    co2kg: 5.0, waterLiters: 3000, laborScore: 45, packagingScore: 42, ingredientScore: 38, carbonScore: 40,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Textile manufacturing and shipping contribute to emissions", rating: "bad" },
      { aspect: "Packaging", detail: "Plastic polybags common in garment shipping", rating: "warn" },
      { aspect: "Labor practices", detail: "Garment industry labor concerns widespread", rating: "warn" },
      { aspect: "Water usage", detail: "Textile dyeing and finishing are water-intensive", rating: "bad" },
      { aspect: "Chemical safety", detail: "Dyes and finishing chemicals may be present", rating: "warn" }
    ],
    alternatives: [
      { name: "Secondhand / Thrift Option", score: 90, grade: "A", reason: "Extends garment life, zero new production" },
      { name: "Certified Organic Brand", score: 76, grade: "B", reason: "GOTS certified, ethical manufacturing" },
      { name: "Local Maker / Artisan", score: 74, grade: "B", reason: "Handmade, transparent production, fair wages" }
    ]
  },
  electronics: {
    co2kg: 30, waterLiters: 8000, laborScore: 48, packagingScore: 52, ingredientScore: 35, carbonScore: 38,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Manufacturing and rare earth mining generate high emissions", rating: "bad" },
      { aspect: "Packaging", detail: "Improved recyclable packaging in recent years", rating: "warn" },
      { aspect: "Labor practices", detail: "Complex global supply chains with oversight challenges", rating: "warn" },
      { aspect: "Water usage", detail: "Semiconductor and mining operations are very water-intensive", rating: "bad" },
      { aspect: "Chemical safety", detail: "Contains heavy metals and flame retardants", rating: "bad" }
    ],
    alternatives: [
      { name: "Refurbished Model", score: 78, grade: "B", reason: "Extends device life, avoids new manufacturing" },
      { name: "Fairphone / Ethical Brand", score: 80, grade: "A", reason: "Modular design, fair-trade minerals" },
      { name: "Repair Your Current Device", score: 92, grade: "A", reason: "Zero new materials, minimal carbon impact" }
    ]
  },
  household: {
    co2kg: 2.0, waterLiters: 900, laborScore: 55, packagingScore: 38, ingredientScore: 42, carbonScore: 45,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Moderate emissions from chemical manufacturing", rating: "warn" },
      { aspect: "Packaging", detail: "Plastic containers standard in the category", rating: "bad" },
      { aspect: "Labor practices", detail: "Standard corporate practices across the industry", rating: "warn" },
      { aspect: "Water usage", detail: "Chemical production uses moderate water resources", rating: "warn" },
      { aspect: "Chemical safety", detail: "May contain synthetic fragrances and surfactants", rating: "warn" }
    ],
    alternatives: [
      { name: "DIY Vinegar + Baking Soda", score: 95, grade: "A", reason: "Zero packaging, non-toxic, extremely cheap" },
      { name: "Refill Station Purchase", score: 82, grade: "A", reason: "Eliminates single-use plastic containers" },
      { name: "Concentrated Eco-Brand", score: 76, grade: "B", reason: "Less water shipped, plant-based formula" }
    ]
  },
  general: {
    co2kg: 3.0, waterLiters: 1200, laborScore: 50, packagingScore: 45, ingredientScore: 45, carbonScore: 42,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Average emissions for this product category", rating: "warn" },
      { aspect: "Packaging", detail: "Standard packaging with some recyclable components", rating: "warn" },
      { aspect: "Labor practices", detail: "Industry standard practices", rating: "warn" },
      { aspect: "Water usage", detail: "Moderate water consumption in production", rating: "warn" },
      { aspect: "Chemical safety", detail: "Meets applicable safety regulations", rating: "good" }
    ],
    alternatives: [
      { name: "Eco-Certified Alternative", score: 78, grade: "B", reason: "Third-party sustainability certification" },
      { name: "Secondhand / Used Option", score: 85, grade: "A", reason: "Extends product life, zero new manufacturing" },
      { name: "Local / Artisan Brand", score: 72, grade: "B", reason: "Shorter supply chain, community support" }
    ]
  }
};

const CATEGORY_KEYWORDS = {
  food: ["chip", "chips", "snack", "cookie", "bread", "cereal", "chocolate", "candy", "pasta", "rice", "soup", "sauce", "yogurt", "cheese", "milk", "butter", "egg", "meat", "chicken", "beef", "fish", "fruit", "vegetable", "organic", "granola", "bar", "protein", "pizza", "burger", "fries", "ice cream", "food"],
  beverage: ["water", "soda", "juice", "coffee", "tea", "beer", "wine", "drink", "cola", "pepsi", "sprite", "fanta", "energy drink", "smoothie", "lemonade", "milk", "beverage"],
  clothing: ["shirt", "t-shirt", "tshirt", "jeans", "pants", "jacket", "coat", "sweater", "dress", "skirt", "shoes", "sneakers", "boots", "socks", "underwear", "hoodie", "fleece", "shorts", "hat", "cap", "scarf", "clothing", "apparel", "wear"],
  electronics: ["phone", "iphone", "samsung", "laptop", "computer", "tablet", "ipad", "tv", "television", "speaker", "headphones", "earbuds", "airpods", "charger", "camera", "watch", "smartwatch", "echo", "alexa", "google home", "gaming", "console", "playstation", "xbox", "nintendo", "electronics"],
  household: ["soap", "detergent", "cleaner", "shampoo", "toothpaste", "deodorant", "lotion", "sunscreen", "bleach", "dishwasher", "sponge", "towel", "tissue", "paper towel", "trash bag", "candle", "air freshener", "laundry", "household"]
};

/* ── Utility Functions ── */
function gradeFromScore(s) {
  if (s >= 80) return 'A';
  if (s >= 60) return 'B';
  if (s >= 40) return 'C';
  if (s >= 20) return 'D';
  return 'F';
}

function gradeColor(g) {
  const map = { A: '#2d6a4f', B: '#40916c', C: '#c0932a', D: '#e07b39', F: '#c45c3c' };
  return map[g] || '#888';
}

function gradeBg(g) {
  const map = { A: '#e8f5e9', B: '#e8f4ef', C: '#fffde7', D: '#fff3e0', F: '#fce4ec' };
  return map[g] || '#f5f5f5';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function getHistory() {
  return JSON.parse(localStorage.getItem('ecotrace_history') || '[]');
}

function setHistory(h) {
  localStorage.setItem('ecotrace_history', JSON.stringify(h));
}

function updateNavCounter() {
  const el = document.getElementById('navCounter');
  if (!el) return;
  const history = getHistory();
  if (!history.length) {
    el.textContent = '0 kg CO2 saved';
    return;
  }
  const totalCO2 = history.reduce((s, h) => s + (h.co2kg || 0), 0);
  const avgScore = Math.round(history.reduce((s, h) => s + h.ecoScore, 0) / history.length);
  const saved = Math.max(0, parseFloat(((100 - avgScore) / 100 * totalCO2 * 0.3).toFixed(1)));
  el.textContent = saved + ' kg CO2 saved';
}

/* ── Analysis Engine ── */
function detectCategory(query) {
  const q = query.toLowerCase();
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    for (const kw of keywords) {
      if (q.includes(kw)) return cat;
    }
  }
  return 'general';
}

function findProduct(query) {
  const q = query.toLowerCase().trim();

  // Exact match
  if (PRODUCT_DB[q]) return PRODUCT_DB[q];

  // Partial match - check if query contains a known product key or vice versa
  for (const [key, data] of Object.entries(PRODUCT_DB)) {
    if (q.includes(key) || key.includes(q)) return data;
    // Check product name match
    if (data.productName.toLowerCase().includes(q) || q.includes(data.productName.toLowerCase())) return data;
    // Check brand match
    const brandName = data.brand.split(' — ')[0].toLowerCase();
    if (q.includes(brandName) || brandName.includes(q)) return data;
  }

  // Fuzzy match - check for significant word overlap
  const queryWords = q.split(/\s+/);
  let bestMatch = null;
  let bestOverlap = 0;

  for (const [key, data] of Object.entries(PRODUCT_DB)) {
    const keyWords = key.split(/\s+/);
    const nameWords = data.productName.toLowerCase().split(/\s+/);
    const allWords = [...new Set([...keyWords, ...nameWords])];

    let overlap = 0;
    for (const qw of queryWords) {
      for (const kw of allWords) {
        if (kw.includes(qw) || qw.includes(kw)) {
          overlap++;
          break;
        }
      }
    }

    if (overlap > bestOverlap) {
      bestOverlap = overlap;
      bestMatch = data;
    }
  }

  if (bestOverlap >= 1) return bestMatch;

  // Category-based fallback
  return generateFromCategory(query);
}

function generateFromCategory(query) {
  const category = detectCategory(query);
  const template = CATEGORIES[category];

  // Generate a slightly randomized score based on the category
  const variation = () => Math.floor(Math.random() * 16) - 8;
  const baseScore = Math.round((template.laborScore + template.packagingScore + template.ingredientScore + template.carbonScore) / 4);
  const ecoScore = Math.max(10, Math.min(90, baseScore + variation()));

  return {
    productName: query.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    brand: "Category estimate based on " + category + " products",
    ecoScore: ecoScore,
    summary: "This analysis is based on category averages for " + category + " products. For a more precise score, we compare against industry benchmarks and typical environmental footprints in this category.",
    co2kg: parseFloat((template.co2kg * (0.7 + Math.random() * 0.6)).toFixed(1)),
    waterLiters: Math.round(template.waterLiters * (0.7 + Math.random() * 0.6)),
    recyclable: "Varies",
    laborScore: Math.max(10, Math.min(95, template.laborScore + variation())),
    packagingScore: Math.max(10, Math.min(95, template.packagingScore + variation())),
    ingredientScore: Math.max(10, Math.min(95, template.ingredientScore + variation())),
    carbonScore: Math.max(10, Math.min(95, template.carbonScore + variation())),
    breakdown: template.breakdown,
    alternatives: template.alternatives
  };
}

function analyzeProduct(query) {
  return new Promise((resolve) => {
    // Simulate a brief analysis delay for UX
    setTimeout(() => {
      const result = findProduct(query);
      result.grade = result.grade || gradeFromScore(result.ecoScore);
      resolve(result);
    }, 1500);
  });
}

/* ── Init nav counter on every page ── */
document.addEventListener('DOMContentLoaded', updateNavCounter);
