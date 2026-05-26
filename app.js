/* =========================================================
   EcoTrace — Unified App Logic
   Multi-API product sustainability analysis

   Data Sources (all free, no API key required):
   1. Open Food Facts    — food & beverages
   2. Open Beauty Facts  — cosmetics & personal care
   3. Open Products Facts — general consumer products
   4. Local PRODUCT_DB   — curated real-life brand data
   5. Category estimates — fallback averages
   ========================================================= */

let currentResult = null;

/* =========================================================
   Curated Product Database
   Real-life data sourced from sustainability reports,
   EPA estimates, and environmental research.
   ========================================================= */

const PRODUCT_DB = {
  "coca-cola classic": {
    productName: "Coca-Cola Classic",
    brand: "The Coca-Cola Company",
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

  "coca-cola": {
    productName: "Coca-Cola Classic",
    brand: "The Coca-Cola Company",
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

  "tide laundry detergent": {
    productName: "Tide Original Liquid Laundry Detergent",
    brand: "Procter & Gamble",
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

  "tide detergent": {
    productName: "Tide Original Liquid Laundry Detergent",
    brand: "Procter & Gamble",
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
    brand: "Frito-Lay / PepsiCo",
    ecoScore: 37,
    summary: "Lay's uses conventionally farmed potato and multi-layer foil packaging that is not recyclable. The high-heat frying process and global distribution add significant carbon emissions.",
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
    brand: "Apple Inc.",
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
    brand: "Unilever",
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

  "nike shoes": {
    productName: "Nike Air Force 1",
    brand: "Nike Inc.",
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
    brand: "Starbucks Corporation",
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
    brand: "Inditex / Zara",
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
    brand: "Amazon",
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
    brand: "H&M Group",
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
  },

  "patagonia fleece jacket": {
    productName: "Patagonia Better Sweater Fleece Jacket",
    brand: "Patagonia",
    ecoScore: 78,
    summary: "Patagonia is an industry leader in sustainability. This fleece is made from 100% recycled polyester, and the company donates 1% of sales to environmental causes. Fair Trade Certified sewn.",
    co2kg: 5.2,
    waterLiters: 1200,
    recyclable: "Yes",
    laborScore: 88,
    packagingScore: 75,
    ingredientScore: 72,
    carbonScore: 70,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Recycled polyester reduces emissions by ~50% vs virgin", rating: "good" },
      { aspect: "Packaging", detail: "Minimal packaging, recyclable poly bag, no excess materials", rating: "good" },
      { aspect: "Labor practices", detail: "Fair Trade Certified, living wages, worker premiums", rating: "good" },
      { aspect: "Water usage", detail: "Recycled polyester uses less water than virgin production", rating: "warn" },
      { aspect: "Chemical safety", detail: "Bluesign approved materials, PFAS-free DWR treatment", rating: "good" }
    ],
    alternatives: [
      { name: "Patagonia Re\\Tool Fleece", score: 82, grade: "A", reason: "Made from even higher recycled content" },
      { name: "Cotopaxi Teca Fleece", score: 76, grade: "B", reason: "Made from remnant fabric, B Corp, 1% for the Planet" },
      { name: "Toad&Co Telluride Sherpa", score: 72, grade: "B", reason: "Recycled polyester, bluesign approved" }
    ]
  },

  "pepsi": {
    productName: "Pepsi Cola",
    brand: "PepsiCo",
    ecoScore: 36,
    summary: "Pepsi faces similar environmental challenges to other major soft drinks: single-use plastic packaging, high water usage, and significant carbon emissions from global distribution.",
    co2kg: 3.5,
    waterLiters: 1850,
    recyclable: "Partial",
    laborScore: 50,
    packagingScore: 36,
    ingredientScore: 32,
    carbonScore: 36,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Global distribution network and refrigeration drive emissions", rating: "bad" },
      { aspect: "Packaging", detail: "PET bottles are recyclable but recycling rates remain low", rating: "warn" },
      { aspect: "Labor practices", detail: "PepsiCo sustainability commitments with mixed execution", rating: "warn" },
      { aspect: "Water usage", detail: "Beverage production requires ~3L water per 1L product", rating: "bad" },
      { aspect: "Chemical safety", detail: "Caramel coloring and phosphoric acid present", rating: "warn" }
    ],
    alternatives: [
      { name: "Olipop Vintage Cola", score: 72, grade: "B", reason: "Plant-based, prebiotic, recyclable can" },
      { name: "Belu Sparkling Water", score: 85, grade: "A", reason: "Carbon-neutral, profits fund water projects" },
      { name: "Reed's Real Ginger Ale", score: 65, grade: "B", reason: "Natural ingredients, less processed" }
    ]
  },

  "nestle water": {
    productName: "Nestlé Pure Life Water",
    brand: "Nestlé",
    ecoScore: 28,
    summary: "Bottled water has one of the worst environmental profiles due to single-use plastic packaging and transportation of a product freely available from taps in most developed areas.",
    co2kg: 0.3,
    waterLiters: 3,
    recyclable: "Yes",
    laborScore: 40,
    packagingScore: 25,
    ingredientScore: 90,
    carbonScore: 30,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Transport of heavy water bottles creates unnecessary emissions", rating: "bad" },
      { aspect: "Packaging", detail: "Single-use PET plastic, low actual recycling rate (~30%)", rating: "bad" },
      { aspect: "Labor practices", detail: "Controversies around water extraction from communities", rating: "bad" },
      { aspect: "Water usage", detail: "Groundwater extraction impacts local water tables", rating: "bad" },
      { aspect: "Chemical safety", detail: "Water meets safety standards, no chemical concerns", rating: "good" }
    ],
    alternatives: [
      { name: "Reusable Water Bottle + Tap", score: 95, grade: "A", reason: "Zero waste, zero transport emissions" },
      { name: "Brita Filtered Water", score: 88, grade: "A", reason: "Reusable filter, drastically less plastic" },
      { name: "Boxed Water Is Better", score: 62, grade: "B", reason: "Carton packaging, more renewable materials" }
    ]
  },

  "samsung galaxy": {
    productName: "Samsung Galaxy S24",
    brand: "Samsung Electronics",
    ecoScore: 48,
    summary: "Samsung has made strides in using recycled materials (ocean-bound plastics, recycled glass) and renewable energy but the overall lifecycle impact of smartphones remains significant.",
    co2kg: 72,
    waterLiters: 13000,
    recyclable: "Partial",
    laborScore: 50,
    packagingScore: 65,
    ingredientScore: 45,
    carbonScore: 46,
    breakdown: [
      { aspect: "Carbon footprint", detail: "72 kg CO2e lifecycle, slightly higher than Apple equivalents", rating: "warn" },
      { aspect: "Packaging", detail: "Box made from recycled materials, no charger included", rating: "good" },
      { aspect: "Labor practices", detail: "Supply chain auditing improved, some gaps remain", rating: "warn" },
      { aspect: "Water usage", detail: "Semiconductor fabrication is extremely water-intensive", rating: "bad" },
      { aspect: "Chemical safety", detail: "Reduced hazardous substances, meets RoHS standards", rating: "warn" }
    ],
    alternatives: [
      { name: "Fairphone 5", score: 80, grade: "A", reason: "Modular, repairable, fair-trade minerals" },
      { name: "Refurbished Galaxy S23", score: 76, grade: "B", reason: "Extends device life, avoids new manufacturing" },
      { name: "Google Pixel 8 (Refurbished)", score: 72, grade: "B", reason: "7 years of updates extends usable life" }
    ]
  },

  "colgate toothpaste": {
    productName: "Colgate Total Toothpaste",
    brand: "Colgate-Palmolive",
    ecoScore: 42,
    summary: "Toothpaste tubes have historically been non-recyclable. Colgate introduced recyclable tubes in 2020 and shared the technology, but chemical ingredients like triclosan (now removed) raised concerns.",
    co2kg: 0.5,
    waterLiters: 280,
    recyclable: "Yes",
    laborScore: 58,
    packagingScore: 55,
    ingredientScore: 40,
    carbonScore: 50,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Low per-unit emissions from manufacturing", rating: "good" },
      { aspect: "Packaging", detail: "New recyclable tube design, cardboard box is recyclable", rating: "warn" },
      { aspect: "Labor practices", detail: "Standard multinational practices, some transparency", rating: "warn" },
      { aspect: "Water usage", detail: "Moderate water use in production", rating: "warn" },
      { aspect: "Chemical safety", detail: "Contains sodium lauryl sulfate and artificial sweeteners", rating: "warn" }
    ],
    alternatives: [
      { name: "Bite Toothpaste Bits", score: 85, grade: "A", reason: "Zero-waste glass jar, plant-based, fluoride option" },
      { name: "David's Natural Toothpaste", score: 78, grade: "B", reason: "Recyclable metal tube, natural ingredients, USA-made" },
      { name: "Hello Toothpaste Tablets", score: 76, grade: "B", reason: "Plastic-free packaging, vegan, no SLS" }
    ]
  },

  "mcdonald's big mac": {
    productName: "McDonald's Big Mac",
    brand: "McDonald's Corporation",
    ecoScore: 25,
    summary: "Beef-based fast food has one of the highest environmental footprints due to cattle methane emissions, land use for feed crops, and massive water consumption in beef production.",
    co2kg: 6.8,
    waterLiters: 3400,
    recyclable: "No",
    laborScore: 42,
    packagingScore: 28,
    ingredientScore: 25,
    carbonScore: 22,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Beef production generates ~6.8 kg CO2e per burger", rating: "bad" },
      { aspect: "Packaging", detail: "Non-recyclable wrappers and containers", rating: "bad" },
      { aspect: "Labor practices", detail: "Ongoing debates about wages and worker conditions", rating: "bad" },
      { aspect: "Water usage", detail: "Beef requires ~3,400L water per burger patty", rating: "bad" },
      { aspect: "Chemical safety", detail: "Contains preservatives, artificial flavors, high sodium", rating: "bad" }
    ],
    alternatives: [
      { name: "Impossible Burger", score: 68, grade: "B", reason: "Plant-based, 89% less emissions than beef" },
      { name: "Beyond Meat Burger", score: 65, grade: "B", reason: "Plant-based, 90% less water usage" },
      { name: "Local grass-fed burger", score: 45, grade: "C", reason: "Better land practices, shorter supply chain" }
    ]
  },

  "amazon basics batteries": {
    productName: "Amazon Basics AA Batteries",
    brand: "Amazon",
    ecoScore: 30,
    summary: "Single-use alkaline batteries contain zinc, manganese dioxide and other metals. They often end up in landfills where they can leach toxic chemicals into soil and groundwater.",
    co2kg: 1.2,
    waterLiters: 450,
    recyclable: "Partial",
    laborScore: 45,
    packagingScore: 35,
    ingredientScore: 25,
    carbonScore: 32,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Mining and processing metals for single-use products", rating: "bad" },
      { aspect: "Packaging", detail: "Plastic blister packs are difficult to recycle", rating: "bad" },
      { aspect: "Labor practices", detail: "Mining supply chains have labor concern risks", rating: "warn" },
      { aspect: "Water usage", detail: "Metal extraction and processing use significant water", rating: "warn" },
      { aspect: "Chemical safety", detail: "Contains heavy metals that can leach in landfills", rating: "bad" }
    ],
    alternatives: [
      { name: "Panasonic Eneloop Rechargeable", score: 82, grade: "A", reason: "Rechargeable 2100 times, pre-charged with solar" },
      { name: "IKEA LADDA Rechargeable", score: 78, grade: "B", reason: "Affordable rechargeable, low self-discharge" },
      { name: "Energizer EcoAdvanced", score: 55, grade: "C", reason: "Made with 4% recycled batteries, still single-use" }
    ]
  },

  "clorox bleach": {
    productName: "Clorox Regular Bleach",
    brand: "The Clorox Company",
    ecoScore: 32,
    summary: "Conventional bleach is effective but environmentally harsh. Sodium hypochlorite production generates chlorine gas byproducts, and the product itself can harm aquatic ecosystems when it enters waterways.",
    co2kg: 1.5,
    waterLiters: 600,
    recyclable: "Yes",
    laborScore: 55,
    packagingScore: 45,
    ingredientScore: 20,
    carbonScore: 38,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Chemical manufacturing has moderate emissions", rating: "warn" },
      { aspect: "Packaging", detail: "HDPE bottle is recyclable in most programs", rating: "good" },
      { aspect: "Labor practices", detail: "Standard corporate practices", rating: "warn" },
      { aspect: "Water usage", detail: "Moderate water use in chemical production", rating: "warn" },
      { aspect: "Chemical safety", detail: "Sodium hypochlorite is toxic to aquatic life", rating: "bad" }
    ],
    alternatives: [
      { name: "Branch Basics Concentrate", score: 82, grade: "A", reason: "Plant-based, biodegradable, refillable system" },
      { name: "Seventh Generation Bleach Alternative", score: 75, grade: "B", reason: "Hydrogen peroxide based, plant-derived" },
      { name: "DIY Vinegar + Baking Soda", score: 95, grade: "A", reason: "Zero packaging, non-toxic, extremely cheap" }
    ]
  },

  "shein dress": {
    productName: "SHEIN Summer Dress",
    brand: "SHEIN",
    ecoScore: 18,
    summary: "SHEIN represents ultra-fast fashion at its most extreme, producing thousands of new styles daily. Polyester-dominant fabrics, opaque supply chains, and massive overproduction create severe environmental impact.",
    co2kg: 11.0,
    waterLiters: 3200,
    recyclable: "No",
    laborScore: 22,
    packagingScore: 20,
    ingredientScore: 18,
    carbonScore: 15,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Air-shipped polyester garments have extreme carbon cost", rating: "bad" },
      { aspect: "Packaging", detail: "Individual plastic poly bags, non-recyclable", rating: "bad" },
      { aspect: "Labor practices", detail: "Documented worker rights violations, minimal transparency", rating: "bad" },
      { aspect: "Water usage", detail: "Synthetic dyes and polyester processing waste water", rating: "bad" },
      { aspect: "Chemical safety", detail: "Reports of lead and PFAS in products exceeding safety limits", rating: "bad" }
    ],
    alternatives: [
      { name: "ThredUp Secondhand", score: 88, grade: "A", reason: "Extends garment life, zero new production" },
      { name: "Pact Organic Dress", score: 78, grade: "B", reason: "GOTS organic cotton, Fair Trade factory" },
      { name: "Reformation Dress", score: 72, grade: "B", reason: "Sustainable fabrics, carbon-neutral, transparent" }
    ]
  },

  "oatly oat milk": {
    productName: "Oatly Original Oat Milk",
    brand: "Oatly",
    ecoScore: 78,
    summary: "Oatly is a leader in plant-based dairy alternatives. Oat milk produces ~80% less greenhouse gas emissions than cow's milk and uses ~60% less energy and ~80% less land.",
    co2kg: 0.4,
    waterLiters: 48,
    recyclable: "Partial",
    laborScore: 72,
    packagingScore: 60,
    ingredientScore: 75,
    carbonScore: 82,
    breakdown: [
      { aspect: "Carbon footprint", detail: "0.4 kg CO2e per liter — ~80% less than dairy milk", rating: "good" },
      { aspect: "Packaging", detail: "Tetra Pak cartons are recyclable but not universally accepted", rating: "warn" },
      { aspect: "Labor practices", detail: "Swedish company with strong labor standards", rating: "good" },
      { aspect: "Water usage", detail: "Oats require minimal irrigation compared to almonds or dairy", rating: "good" },
      { aspect: "Chemical safety", detail: "Contains rapeseed oil; no artificial additives", rating: "good" }
    ],
    alternatives: [
      { name: "Minor Figures Oat Milk", score: 80, grade: "A", reason: "B Corp certified, carbon-neutral, barista quality" },
      { name: "Homemade Oat Milk", score: 92, grade: "A", reason: "Zero packaging, zero transport, pennies per liter" },
      { name: "Alpro Oat Milk", score: 74, grade: "B", reason: "Sustainably sourced oats, recyclable carton" }
    ]
  },

  "nutella": {
    productName: "Nutella Hazelnut Spread",
    brand: "Ferrero",
    ecoScore: 35,
    summary: "Nutella's primary ingredient is sugar, followed by palm oil — a leading driver of tropical deforestation. While Ferrero sources 100% RSPO certified palm oil, the environmental legacy of palm plantations remains concerning.",
    co2kg: 2.8,
    waterLiters: 1400,
    recyclable: "Partial",
    laborScore: 48,
    packagingScore: 50,
    ingredientScore: 30,
    carbonScore: 35,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Palm oil deforestation and global shipping add emissions", rating: "bad" },
      { aspect: "Packaging", detail: "Glass jar is recyclable, plastic lid is not in most areas", rating: "warn" },
      { aspect: "Labor practices", detail: "Hazelnut harvesting linked to child labor concerns in Turkey", rating: "bad" },
      { aspect: "Water usage", detail: "Cocoa and hazelnut cultivation are water-intensive", rating: "bad" },
      { aspect: "Chemical safety", detail: "High sugar content; palm oil processing creates contaminants", rating: "warn" }
    ],
    alternatives: [
      { name: "Justin's Chocolate Hazelnut Butter", score: 68, grade: "B", reason: "Responsibly sourced, less sugar, no palm oil" },
      { name: "Nocciolata Organic Spread", score: 72, grade: "B", reason: "Organic, fair-trade cocoa, palm oil free" },
      { name: "Homemade Hazelnut Spread", score: 80, grade: "A", reason: "Control ingredients, zero packaging waste" }
    ]
  },

  "tesla model 3": {
    productName: "Tesla Model 3",
    brand: "Tesla Inc.",
    ecoScore: 65,
    summary: "Electric vehicles produce zero tailpipe emissions and significantly lower lifetime carbon than ICE vehicles. However, battery manufacturing is resource-intensive, and the electricity source matters greatly.",
    co2kg: 8500,
    waterLiters: 52000,
    recyclable: "Partial",
    laborScore: 52,
    packagingScore: 60,
    ingredientScore: 55,
    carbonScore: 68,
    breakdown: [
      { aspect: "Carbon footprint", detail: "~50% less lifetime CO2 than equivalent ICE car", rating: "good" },
      { aspect: "Packaging", detail: "Minimal packaging in delivery process", rating: "good" },
      { aspect: "Labor practices", detail: "OSHA concerns at factories, anti-union stance", rating: "warn" },
      { aspect: "Water usage", detail: "Lithium mining in South America strains water resources", rating: "bad" },
      { aspect: "Chemical safety", detail: "Battery contains cobalt and lithium with mining impacts", rating: "warn" }
    ],
    alternatives: [
      { name: "Public Transit / E-Bike", score: 95, grade: "A", reason: "Lowest per-mile carbon option" },
      { name: "Used/Pre-owned EV", score: 82, grade: "A", reason: "Avoids new battery manufacturing impact" },
      { name: "Hyundai Ioniq 6", score: 68, grade: "B", reason: "High efficiency, commitment to recycled materials" }
    ]
  }
};

/* =========================================================
   Category Defaults
   ========================================================= */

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
  beauty: {
    co2kg: 1.2, waterLiters: 500, laborScore: 50, packagingScore: 35, ingredientScore: 45, carbonScore: 48,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Moderate emissions from cosmetic production", rating: "warn" },
      { aspect: "Packaging", detail: "Multi-material packaging common, often non-recyclable", rating: "bad" },
      { aspect: "Labor practices", detail: "Varies significantly by brand and sourcing", rating: "warn" },
      { aspect: "Water usage", detail: "Moderate water use in formulation and manufacturing", rating: "warn" },
      { aspect: "Chemical safety", detail: "May contain parabens, phthalates, or synthetic fragrances", rating: "warn" }
    ],
    alternatives: [
      { name: "Clean Beauty Brand", score: 78, grade: "B", reason: "EWG Verified, transparent ingredient lists" },
      { name: "Refillable Beauty System", score: 82, grade: "A", reason: "Eliminates packaging waste on refills" },
      { name: "DIY Natural Alternative", score: 88, grade: "A", reason: "Zero packaging, all-natural ingredients" }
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
  food: ["chip", "chips", "snack", "cookie", "bread", "cereal", "chocolate", "candy", "pasta", "rice", "soup", "sauce", "yogurt", "cheese", "milk", "butter", "egg", "meat", "chicken", "beef", "fish", "fruit", "vegetable", "organic", "granola", "bar", "protein", "pizza", "burger", "fries", "ice cream", "food", "nutella", "spread", "peanut butter", "jam", "ketchup", "mustard", "mayo", "big mac"],
  beverage: ["water", "soda", "juice", "coffee", "tea", "beer", "wine", "drink", "cola", "pepsi", "sprite", "fanta", "energy drink", "smoothie", "lemonade", "beverage", "oat milk", "almond milk", "soy milk"],
  clothing: ["shirt", "t-shirt", "tshirt", "jeans", "pants", "jacket", "coat", "sweater", "dress", "skirt", "shoes", "sneakers", "boots", "socks", "underwear", "hoodie", "fleece", "shorts", "hat", "cap", "scarf", "clothing", "apparel", "wear"],
  electronics: ["phone", "iphone", "samsung", "galaxy", "laptop", "computer", "tablet", "ipad", "tv", "television", "speaker", "headphones", "earbuds", "airpods", "charger", "camera", "watch", "smartwatch", "echo", "alexa", "google home", "gaming", "console", "playstation", "xbox", "nintendo", "electronics", "battery", "batteries", "tesla", "model 3"],
  household: ["soap", "detergent", "cleaner", "shampoo", "toothpaste", "deodorant", "lotion", "sunscreen", "bleach", "dishwasher", "sponge", "towel", "tissue", "paper towel", "trash bag", "candle", "air freshener", "laundry", "household", "clorox", "lysol", "windex"],
  beauty: ["makeup", "mascara", "lipstick", "foundation", "concealer", "blush", "eyeshadow", "eyeliner", "moisturizer", "serum", "toner", "cleanser", "face wash", "body wash", "perfume", "cologne", "nail polish", "hair dye", "conditioner", "beauty", "cosmetic", "skincare"]
};

/* =========================================================
   Utility Functions
   ========================================================= */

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

/* =========================================================
   Open Food Facts Helpers
   ========================================================= */

function offEcoGradeToScore(grade) {
  const map = { a: 88, b: 72, c: 52, d: 34, e: 18 };
  return map[(grade || '').toLowerCase()] || null;
}

function offNutriGradeToScore(grade) {
  const map = { a: 85, b: 70, c: 52, d: 35, e: 20 };
  return map[(grade || '').toLowerCase()] || 50;
}

function offPackagingScore(product) {
  const tags = (product.packaging_tags || []).map(t => t.toLowerCase());
  let score = 50;

  if (tags.some(t => t.includes('cardboard') || t.includes('paper'))) score += 15;
  if (tags.some(t => t.includes('glass'))) score += 12;
  if (tags.some(t => t.includes('recyclable') && !t.includes('non-recyclable'))) score += 15;
  if (tags.some(t => t.includes('compostable'))) score += 20;
  if (tags.some(t => t.includes('reusable'))) score += 10;

  if (tags.some(t => t.includes('non-recyclable'))) score -= 20;
  if (tags.some(t => t.includes('plastic'))) score -= 15;
  if (tags.some(t => t.includes('multilayer') || t.includes('multi-layer'))) score -= 20;

  return Math.max(5, Math.min(95, score));
}

function offPackagingRecyclable(tags = []) {
  const t = tags.map(x => x.toLowerCase());
  if (t.some(x => x.includes('non-recyclable'))) return 'No';
  if (t.some(x => x.includes('recyclable'))) return 'Yes';
  if (t.some(x => x.includes('plastic'))) return 'Partial';
  return 'Varies';
}

function offCo2Estimate(product) {
  const agri = product.ecoscore_data?.agribalyse;
  if (agri?.co2_total) return Number(agri.co2_total.toFixed(2));

  const map = { a: 0.8, b: 1.8, c: 3.2, d: 5.5, e: 8.0 };
  return map[(product.ecoscore_grade || '').toLowerCase()] || 2.5;
}

function offWaterEstimate(product) {
  const categories = (product.categories_tags || []).map(c => c.toLowerCase());

  if (categories.some(c => c.includes('coffee'))) return 2200;
  if (categories.some(c => c.includes('beef') || c.includes('meat'))) return 6500;
  if (categories.some(c => c.includes('dairy') || c.includes('cheese'))) return 1800;
  if (categories.some(c => c.includes('chocolate'))) return 2400;
  if (categories.some(c => c.includes('beverages') || c.includes('drinks'))) return 700;
  if (categories.some(c => c.includes('cereals') || c.includes('bread'))) return 900;
  if (categories.some(c => c.includes('snacks'))) return 600;
  if (categories.some(c => c.includes('fruits') || c.includes('vegetables'))) return 400;

  return 800;
}

function offBuildBreakdown(product) {
  const ecoGrade = (product.ecoscore_grade || '').toLowerCase();
  const nutriGrade = (product.nutriscore_grade || '').toLowerCase();
  const packaging = (product.packaging_tags || []).map(t => t.toLowerCase());
  const labels = (product.labels_tags || []).map(t => t.toLowerCase());

  const carbonRating = { a: 'good', b: 'good', c: 'warn', d: 'bad', e: 'bad' }[ecoGrade] || 'warn';
  const carbonDetail = ecoGrade
    ? `Open Food Facts Eco-Score grade: ${ecoGrade.toUpperCase()} — based on lifecycle analysis`
    : 'Eco-Score not available; estimate based on product category';

  const hasRecyclable = packaging.some(t => t.includes('recyclable') && !t.includes('non-recyclable'));
  const hasPlastic = packaging.some(t => t.includes('plastic'));
  const hasMultilayer = packaging.some(t => t.includes('multilayer') || t.includes('multi-layer'));
  const packagingRating = hasMultilayer ? 'bad' : hasRecyclable ? 'good' : hasPlastic ? 'warn' : 'warn';
  const packagingDetail = packaging.length
    ? `Packaging: ${packaging.slice(0, 3).map(t => t.replace('en:', '')).join(', ')}`
    : 'Packaging data not available from Open Food Facts';

  const hasFairTrade = labels.some(l => l.includes('fair-trade') || l.includes('fairtrade'));
  const hasOrganic = labels.some(l => l.includes('organic'));
  const laborRating = hasFairTrade ? 'good' : 'warn';
  const laborDetail = hasFairTrade
    ? 'Fair Trade certified — verified ethical sourcing standards'
    : hasOrganic
      ? 'Organic certification — typically better farm labor standards'
      : 'No fair-trade certification detected in product labels';

  const waterEstimate = offWaterEstimate(product);
  const waterRating = waterEstimate > 3000 ? 'bad' : waterEstimate > 1000 ? 'warn' : 'good';
  const waterDetail = `Estimated ${waterEstimate.toLocaleString()}L water per kg based on product category`;

  const additiveCount = (product.additives_tags || []).length;
  const ingredientRating = additiveCount > 5 ? 'bad' : additiveCount > 2 ? 'warn' : (nutriGrade === 'a' || nutriGrade === 'b') ? 'good' : 'warn';
  const ingredientDetail = additiveCount > 0
    ? `Contains ${additiveCount} additive(s); Nutri-Score: ${nutriGrade ? nutriGrade.toUpperCase() : 'N/A'}`
    : `No additives listed; Nutri-Score: ${nutriGrade ? nutriGrade.toUpperCase() : 'N/A'}`;

  return [
    { aspect: "Carbon footprint", detail: carbonDetail, rating: carbonRating },
    { aspect: "Packaging", detail: packagingDetail, rating: packagingRating },
    { aspect: "Labor practices", detail: laborDetail, rating: laborRating },
    { aspect: "Water usage", detail: waterDetail, rating: waterRating },
    { aspect: "Chemical safety", detail: ingredientDetail, rating: ingredientRating }
  ];
}

function offBuildAlternatives(product) {
  const category = detectCategory(
    [product.product_name, ...(product.categories_tags || [])].join(' ')
  );
  return (CATEGORIES[category] || CATEGORIES.general).alternatives;
}

function offBuildSummary(product, ecoScore) {
  const name = product.product_name || 'This product';
  const brand = product.brands || 'Unknown brand';
  const ecoGrade = product.ecoscore_grade;
  const nutriGrade = product.nutriscore_grade;

  let summary = `${name} by ${brand}`;

  if (ecoGrade) {
    summary += ` has an Open Food Facts Eco-Score of ${ecoGrade.toUpperCase()}`;
    if (ecoScore >= 70) summary += ', indicating relatively low environmental impact.';
    else if (ecoScore >= 45) summary += ', indicating moderate environmental impact with room for improvement.';
    else summary += ', indicating high environmental impact.';
  } else {
    summary += '. Environmental data is estimated based on product category averages.';
  }

  if (nutriGrade) {
    summary += ` Nutri-Score is ${nutriGrade.toUpperCase()}.`;
  }

  const labels = (product.labels_tags || [])
    .filter(l => ['en:organic', 'en:fair-trade', 'en:fairtrade', 'en:rainforest-alliance'].some(k => l.includes(k)));
  if (labels.length) {
    summary += ' Notable certifications: ' + labels.map(l => l.replace('en:', '')).join(', ') + '.';
  }

  return summary;
}

/* =========================================================
   OFF Product Mapping
   ========================================================= */

function mapOffProductToEcoTrace(product) {
  const ecoScore = offEcoGradeToScore(product.ecoscore_grade)
    ?? Math.round((offNutriGradeToScore(product.nutriscore_grade) + offPackagingScore(product)) / 2);

  const packScr = offPackagingScore(product);
  const ingredScr = offNutriGradeToScore(product.nutriscore_grade);
  const hasFairTrade = (product.labels_tags || []).some(l => l.includes('fair-trade') || l.includes('fairtrade'));
  const laborScr = hasFairTrade ? 78 : 52;
  const carbonScr = offEcoGradeToScore(product.ecoscore_grade) || 45;

  const co2 = offCo2Estimate(product);
  const water = offWaterEstimate(product);
  const recyclable = offPackagingRecyclable(product.packaging_tags);
  const breakdown = offBuildBreakdown(product);
  const alternatives = offBuildAlternatives(product);
  const summary = offBuildSummary(product, ecoScore);

  const brandRaw = product.brands || '';
  const brandDisplay = brandRaw
    ? `${brandRaw} — via Open Food Facts`
    : 'Brand unknown — via Open Food Facts';

  return {
    productName: product.product_name || product.generic_name || 'Unknown Product',
    brand: brandDisplay,
    ecoScore,
    grade: gradeFromScore(ecoScore),
    summary,
    co2kg: co2,
    waterLiters: water,
    recyclable,
    laborScore: laborScr,
    packagingScore: packScr,
    ingredientScore: ingredScr,
    carbonScore: carbonScr,
    breakdown,
    alternatives,
    _source: 'api',
    _offData: {
      barcode: product.code,
      ecoscore_grade: product.ecoscore_grade,
      nutriscore_grade: product.nutriscore_grade,
      image_url: product.image_url,
      url: product.url || `https://world.openfoodfacts.org/product/${product.code}`,
      ingredients_text: product.ingredients_text,
      additives_n: product.additives_n
    }
  };
}

/* =========================================================
   API Fetch Helpers
   ========================================================= */

async function safeFetch(url, headers = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    console.log('[EcoTrace] Fetching:', url);
    const res = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'User-Agent': 'EcoTrace/1.0 (ecotrace-app)',
        ...headers
      }
    });
    clearTimeout(timeout);
    if (!res.ok) {
      console.warn('[EcoTrace] HTTP', res.status, 'for', url);
      return null;
    }
    return await res.json();
  } catch (err) {
    clearTimeout(timeout);
    console.warn('[EcoTrace] Fetch failed:', err.message);
    return null;
  }
}

/* =========================================================
   API 1: Open Food Facts (food & beverages)
   https://world.openfoodfacts.org — free, no key required
   ========================================================= */

async function fetchFromOpenFoodFacts(query) {
  const fields = [
    'code', 'product_name', 'generic_name', 'brands', 'categories_tags',
    'packaging_tags', 'labels_tags', 'ecoscore_grade', 'ecoscore_data',
    'nutriscore_grade', 'additives_tags', 'image_url', 'url',
    'ingredients_text', 'additives_n'
  ].join(',');

  const params = new URLSearchParams({
    search_terms: query,
    search_simple: 1,
    action: 'process',
    json: 1,
    page_size: 5,
    fields,
    sort_by: 'unique_scans_n'
  });

  const url = `https://world.openfoodfacts.org/cgi/search.pl?${params}`;
  const data = await safeFetch(url);

  if (!data?.products?.length) return null;

  const valid = data.products.filter(p => p.product_name && p.product_name.trim().length > 0);
  if (!valid.length) return null;

  const withEco = valid.filter(p => p.ecoscore_grade);
  const best = withEco.length ? withEco[0] : valid[0];

  const result = mapOffProductToEcoTrace(best);
  result._source = 'open_food_facts';
  return result;
}

/* =========================================================
   API 2: Open Beauty Facts (cosmetics & personal care)
   https://world.openbeautyfacts.org — free, no key required
   ========================================================= */

function mapBeautyProductToEcoTrace(product) {
  const labels = (product.labels_tags || []).map(l => l.toLowerCase());
  const packaging = (product.packaging_tags || []).map(t => t.toLowerCase());
  const ingredients = product.ingredients_text || '';

  let ingredientScore = 50;
  const harmfulIngredients = ['paraben', 'phthalate', 'formaldehyde', 'triclosan', 'oxybenzone', 'sodium lauryl sulfate', 'sls', 'mineral oil', 'petrolatum'];
  const beneficialLabels = ['organic', 'natural', 'vegan', 'cruelty-free', 'ecocert', 'cosmos'];

  const ingredientsLower = ingredients.toLowerCase();
  let harmfulCount = 0;
  for (const h of harmfulIngredients) {
    if (ingredientsLower.includes(h)) harmfulCount++;
  }
  ingredientScore = Math.max(10, 70 - harmfulCount * 10);

  let laborScore = 50;
  if (labels.some(l => l.includes('fair-trade') || l.includes('fairtrade'))) laborScore = 78;
  if (labels.some(l => l.includes('cruelty-free') || l.includes('not-tested-on-animals'))) laborScore = Math.max(laborScore, 65);

  let packScore = 50;
  if (packaging.some(t => t.includes('glass'))) packScore += 12;
  if (packaging.some(t => t.includes('recyclable'))) packScore += 15;
  if (packaging.some(t => t.includes('plastic'))) packScore -= 15;
  packScore = Math.max(10, Math.min(90, packScore));

  const hasGoodCert = labels.some(l => beneficialLabels.some(b => l.includes(b)));
  const ecoScore = Math.round((ingredientScore + laborScore + packScore + (hasGoodCert ? 70 : 45)) / 4);

  const breakdownRating = (score) => score > 70 ? 'good' : score > 40 ? 'warn' : 'bad';

  const brandRaw = product.brands || '';
  const recyclable = offPackagingRecyclable(product.packaging_tags);

  return {
    productName: product.product_name || product.generic_name || 'Unknown Beauty Product',
    brand: brandRaw ? `${brandRaw} — via Open Beauty Facts` : 'Brand unknown — via Open Beauty Facts',
    ecoScore,
    grade: gradeFromScore(ecoScore),
    summary: `${product.product_name || 'This product'} by ${brandRaw || 'unknown brand'}: analyzed via Open Beauty Facts.${hasGoodCert ? ' Has eco-certifications.' : ''} ${harmfulCount > 0 ? `Contains ${harmfulCount} ingredient(s) of concern.` : 'No harmful ingredients detected.'}`,
    co2kg: 0.8,
    waterLiters: 400,
    recyclable,
    laborScore,
    packagingScore: packScore,
    ingredientScore,
    carbonScore: 50,
    breakdown: [
      { aspect: "Carbon footprint", detail: "Estimated based on personal care category averages", rating: "warn" },
      { aspect: "Packaging", detail: packaging.length ? `Packaging: ${packaging.slice(0, 3).map(t => t.replace('en:', '')).join(', ')}` : 'Packaging data not available', rating: breakdownRating(packScore) },
      { aspect: "Labor practices", detail: labels.some(l => l.includes('cruelty-free')) ? 'Cruelty-free certified' : 'No cruelty-free or fair-trade certifications detected', rating: breakdownRating(laborScore) },
      { aspect: "Water usage", detail: "Moderate water use typical for beauty products", rating: "warn" },
      { aspect: "Chemical safety", detail: harmfulCount > 0 ? `${harmfulCount} ingredient(s) of concern found in formula` : 'No known harmful ingredients detected', rating: breakdownRating(ingredientScore) }
    ],
    alternatives: CATEGORIES.beauty.alternatives,
    _source: 'open_beauty_facts',
    _offData: {
      barcode: product.code,
      image_url: product.image_url,
      ingredients_text: product.ingredients_text
    }
  };
}

async function fetchFromOpenBeautyFacts(query) {
  const fields = [
    'code', 'product_name', 'generic_name', 'brands', 'categories_tags',
    'packaging_tags', 'labels_tags', 'image_url', 'ingredients_text'
  ].join(',');

  const params = new URLSearchParams({
    search_terms: query,
    search_simple: 1,
    action: 'process',
    json: 1,
    page_size: 5,
    fields
  });

  const url = `https://world.openbeautyfacts.org/cgi/search.pl?${params}`;
  const data = await safeFetch(url);

  if (!data?.products?.length) return null;

  const valid = data.products.filter(p => p.product_name && p.product_name.trim().length > 0);
  if (!valid.length) return null;

  return mapBeautyProductToEcoTrace(valid[0]);
}

/* =========================================================
   API 3: Open Products Facts (general consumer products)
   https://world.openproductsfacts.org — free, no key required
   ========================================================= */

function mapGenericProductToEcoTrace(product) {
  const labels = (product.labels_tags || []).map(l => l.toLowerCase());
  const packaging = (product.packaging_tags || []).map(t => t.toLowerCase());
  const categories = (product.categories_tags || []).map(c => c.toLowerCase());

  const category = detectCategory(
    [product.product_name, ...categories].join(' ')
  );
  const template = CATEGORIES[category] || CATEGORIES.general;

  let packScore = 50;
  if (packaging.some(t => t.includes('recyclable'))) packScore += 15;
  if (packaging.some(t => t.includes('cardboard') || t.includes('paper'))) packScore += 12;
  if (packaging.some(t => t.includes('plastic'))) packScore -= 15;
  packScore = Math.max(10, Math.min(90, packScore));

  let laborScore = 50;
  if (labels.some(l => l.includes('fair-trade') || l.includes('fairtrade'))) laborScore = 78;

  const hasCert = labels.some(l => ['organic', 'eco', 'green', 'sustainable', 'certified'].some(k => l.includes(k)));
  const ecoScore = Math.round((packScore + laborScore + template.carbonScore + (hasCert ? 68 : 42)) / 4);

  const brandRaw = product.brands || '';

  return {
    productName: product.product_name || product.generic_name || 'Unknown Product',
    brand: brandRaw ? `${brandRaw} — via Open Products Facts` : 'Brand unknown — via Open Products Facts',
    ecoScore,
    grade: gradeFromScore(ecoScore),
    summary: `${product.product_name || 'This product'} by ${brandRaw || 'unknown brand'}: analyzed via Open Products Facts database.${hasCert ? ' Has sustainability certifications.' : ''}`,
    co2kg: template.co2kg,
    waterLiters: template.waterLiters,
    recyclable: offPackagingRecyclable(product.packaging_tags),
    laborScore,
    packagingScore: packScore,
    ingredientScore: template.ingredientScore,
    carbonScore: template.carbonScore,
    breakdown: template.breakdown,
    alternatives: template.alternatives,
    _source: 'open_products_facts',
    _offData: {
      barcode: product.code,
      image_url: product.image_url
    }
  };
}

async function fetchFromOpenProductsFacts(query) {
  const fields = [
    'code', 'product_name', 'generic_name', 'brands', 'categories_tags',
    'packaging_tags', 'labels_tags', 'image_url'
  ].join(',');

  const params = new URLSearchParams({
    search_terms: query,
    search_simple: 1,
    action: 'process',
    json: 1,
    page_size: 5,
    fields
  });

  const url = `https://world.openproductsfacts.org/cgi/search.pl?${params}`;
  const data = await safeFetch(url);

  if (!data?.products?.length) return null;

  const valid = data.products.filter(p => p.product_name && p.product_name.trim().length > 0);
  if (!valid.length) return null;

  return mapGenericProductToEcoTrace(valid[0]);
}

/* =========================================================
   Barcode Lookup (all three databases)
   ========================================================= */

function looksLikeBarcode(query) {
  return /^\d{8,14}$/.test(query.trim());
}

async function fetchByBarcode(barcode) {
  const apis = [
    { url: `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`, mapper: mapOffProductToEcoTrace, source: 'open_food_facts' },
    { url: `https://world.openbeautyfacts.org/api/v0/product/${barcode}.json`, mapper: mapBeautyProductToEcoTrace, source: 'open_beauty_facts' },
    { url: `https://world.openproductsfacts.org/api/v0/product/${barcode}.json`, mapper: mapGenericProductToEcoTrace, source: 'open_products_facts' }
  ];

  for (const api of apis) {
    const data = await safeFetch(api.url);
    if (data && data.status === 1 && data.product && data.product.product_name) {
      const result = api.mapper(data.product);
      result._source = api.source;
      return result;
    }
  }

  return null;
}

/* =========================================================
   Local Product Matching
   ========================================================= */

function findProductInLocalDb(query) {
  const q = query.toLowerCase().trim();

  if (PRODUCT_DB[q]) return PRODUCT_DB[q];

  for (const [key, data] of Object.entries(PRODUCT_DB)) {
    if (q.includes(key) || key.includes(q)) return data;
    if (data.productName.toLowerCase().includes(q) || q.includes(data.productName.toLowerCase())) return data;
    const brandName = data.brand.split(' — ')[0].toLowerCase();
    if (q.includes(brandName) || brandName.includes(q)) return data;
  }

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
        if (kw.includes(qw) || qw.includes(kw)) { overlap++; break; }
      }
    }

    if (overlap > bestOverlap) { bestOverlap = overlap; bestMatch = data; }
  }

  if (bestOverlap >= 1) return bestMatch;
  return null;
}

/* =========================================================
   Fallback Category Estimate
   ========================================================= */

function detectCategory(query) {
  const q = query.toLowerCase();
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    for (const kw of keywords) {
      if (q.includes(kw)) return cat;
    }
  }
  return 'general';
}

function generateFromCategory(query) {
  const category = detectCategory(query);
  const template = CATEGORIES[category] || CATEGORIES.general;

  const variation = () => Math.floor(Math.random() * 16) - 8;
  const baseScore = Math.round(
    (template.laborScore + template.packagingScore + template.ingredientScore + template.carbonScore) / 4
  );
  const ecoScore = Math.max(10, Math.min(90, baseScore + variation()));

  return {
    productName: query.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    brand: "Category estimate based on " + category + " products",
    ecoScore,
    grade: gradeFromScore(ecoScore),
    summary: `This analysis is based on category averages for ${category} products. For a more precise score, search for the specific brand name.`,
    co2kg: parseFloat((template.co2kg * (0.7 + Math.random() * 0.6)).toFixed(1)),
    waterLiters: Math.round(template.waterLiters * (0.7 + Math.random() * 0.6)),
    recyclable: "Varies",
    laborScore: Math.max(10, Math.min(95, template.laborScore + variation())),
    packagingScore: Math.max(10, Math.min(95, template.packagingScore + variation())),
    ingredientScore: Math.max(10, Math.min(95, template.ingredientScore + variation())),
    carbonScore: Math.max(10, Math.min(95, template.carbonScore + variation())),
    breakdown: template.breakdown,
    alternatives: template.alternatives,
    _source: 'category_estimate'
  };
}

/* =========================================================
   Main Analysis Engine
   Resolution order:
   1. Barcode → all three Open * Facts APIs
   2. Local PRODUCT_DB (curated real-life brand data)
   3. Open Food Facts search API
   4. Open Beauty Facts search API
   5. Open Products Facts search API
   6. Category-average fallback
   ========================================================= */

async function analyzeProduct(query) {
  query = query.trim();

  // 1. Barcode lookup across all databases
  if (looksLikeBarcode(query)) {
    const result = await fetchByBarcode(query);
    if (result) {
      result.grade = result.grade || gradeFromScore(result.ecoScore);
      return result;
    }
  }

  // 2. Local curated database (instant, accurate brand data)
  const local = findProductInLocalDb(query);
  if (local) {
    const r = { ...local };
    r.grade = r.grade || gradeFromScore(r.ecoScore);
    r._source = 'curated_database';
    return r;
  }

  // 3. Open Food Facts (food & beverages)
  const offResult = await fetchFromOpenFoodFacts(query);
  if (offResult) {
    offResult.grade = offResult.grade || gradeFromScore(offResult.ecoScore);
    return offResult;
  }

  // 4. Open Beauty Facts (cosmetics & personal care)
  const beautyResult = await fetchFromOpenBeautyFacts(query);
  if (beautyResult) {
    beautyResult.grade = beautyResult.grade || gradeFromScore(beautyResult.ecoScore);
    return beautyResult;
  }

  // 5. Open Products Facts (general consumer products)
  const prodResult = await fetchFromOpenProductsFacts(query);
  if (prodResult) {
    prodResult.grade = prodResult.grade || gradeFromScore(prodResult.ecoScore);
    return prodResult;
  }

  // 6. Category-average fallback
  const fallback = generateFromCategory(query);
  fallback.grade = fallback.grade || gradeFromScore(fallback.ecoScore);
  return fallback;
}

/* =========================================================
   UI Logic
   ========================================================= */

const loadingMessages = [
  'Scanning supply chain data...',
  'Querying Open Food Facts...',
  'Checking Open Beauty Facts...',
  'Searching Open Products Facts...',
  'Cross-referencing carbon emissions...',
  'Evaluating labor practices...',
  'Checking packaging recyclability...',
  'Generating eco-score...'
];

function fillSearch(txt) {
  document.getElementById('searchInput').value = txt;
  runSearch();
}

async function runSearch() {
  const query = document.getElementById('searchInput').value.trim();
  if (!query) return;

  document.getElementById('resultCard').style.display = 'none';
  document.getElementById('loadingState').style.display = 'block';
  document.getElementById('searchBtn').disabled = true;

  let msgIdx = 0;
  const cycleMsg = setInterval(() => {
    document.getElementById('loadingText').textContent =
      loadingMessages[msgIdx++ % loadingMessages.length];
  }, 600);

  try {
    const result = await analyzeProduct(query);
    currentResult = result;
    clearInterval(cycleMsg);
    renderResult(result);
  } catch (err) {
    clearInterval(cycleMsg);
    console.error('[EcoTrace] Analysis error:', err);
    showToast('Analysis failed. Please try again.');
  } finally {
    document.getElementById('loadingState').style.display = 'none';
    document.getElementById('searchBtn').disabled = false;
  }
}

/* =========================================================
   Render Result
   ========================================================= */

function renderResult(r) {
  console.log('[EcoTrace] Result:', r);

  const grade = r.grade || gradeFromScore(r.ecoScore);
  const color = gradeColor(grade);
  const bg = gradeBg(grade);

  const badge = document.getElementById('scoreBadge');
  if (badge) {
    badge.style.background = bg;
    const gradeEl = badge.querySelector('.grade');
    const scoreEl = badge.querySelector('.score-num');
    if (gradeEl) { gradeEl.textContent = grade; gradeEl.style.color = color; }
    if (scoreEl) { scoreEl.textContent = r.ecoScore + '/100'; scoreEl.style.color = color; }
  }

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value || '';
  };

  setText('resultName', r.productName);
  setText('resultBrand', r.brand);
  setText('resultSummary', r.summary);

  const metrics = [
    {
      label: 'CO2 Emissions',
      value: `${r.co2kg || 0} kg`,
      fill: Math.min(100, (r.co2kg || 0) * 4),
      color: r.co2kg < 2 ? '#40916c' : r.co2kg < 5 ? '#c0932a' : '#c45c3c'
    },
    {
      label: 'Water Usage',
      value: `${(r.waterLiters || 0).toLocaleString()} L`,
      fill: Math.min(100, (r.waterLiters || 0) / 20),
      color: '#4a9eca'
    },
    {
      label: 'Packaging',
      value: r.recyclable || 'Mixed',
      fill: r.packagingScore || 50,
      color: (r.packagingScore || 0) > 70 ? '#40916c' : (r.packagingScore || 0) > 40 ? '#c0932a' : '#c45c3c'
    },
    {
      label: 'Labor Score',
      value: `${r.laborScore || 0}/100`,
      fill: r.laborScore || 0,
      color: (r.laborScore || 0) > 70 ? '#40916c' : (r.laborScore || 0) > 40 ? '#c0932a' : '#c45c3c'
    },
    {
      label: 'Carbon Score',
      value: `${r.carbonScore || 0}/100`,
      fill: r.carbonScore || 0,
      color: (r.carbonScore || 0) > 70 ? '#40916c' : (r.carbonScore || 0) > 40 ? '#c0932a' : '#c45c3c'
    },
    {
      label: 'Ingredient Safety',
      value: `${r.ingredientScore || 0}/100`,
      fill: r.ingredientScore || 0,
      color: (r.ingredientScore || 0) > 70 ? '#40916c' : (r.ingredientScore || 0) > 40 ? '#c0932a' : '#c45c3c'
    }
  ];

  const metricsGrid = document.getElementById('metricsGrid');
  if (metricsGrid) {
    metricsGrid.innerHTML = metrics.map(m => `
      <div class="metric-item">
        <div class="metric-label">${m.label}</div>
        <div class="metric-value">${m.value}</div>
        <div class="metric-bar">
          <div class="metric-fill" style="width:${m.fill}%;background:${m.color}"></div>
        </div>
      </div>
    `).join('');
  }

  const tagClass = { good: 'tag-good', warn: 'tag-warn', bad: 'tag-bad' };
  const tagLabel = { good: 'Good', warn: 'Mixed', bad: 'Concern' };

  const breakdownList = document.getElementById('breakdownList');
  if (breakdownList) {
    breakdownList.innerHTML = (r.breakdown || []).map(b => `
      <div class="breakdown-item">
        <div class="breakdown-dot" style="background:${b.rating === 'good' ? '#40916c' : b.rating === 'warn' ? '#c0932a' : '#c45c3c'}"></div>
        <div class="breakdown-text"><strong>${b.aspect}</strong> — ${b.detail}</div>
        <span class="breakdown-tag ${tagClass[b.rating]}">${tagLabel[b.rating]}</span>
      </div>
    `).join('');
  }

  const altsGrid = document.getElementById('altsGrid');
  if (altsGrid) {
    altsGrid.innerHTML = (r.alternatives || []).map(a => `
      <div class="alt-card" onclick="fillSearch('${a.name.replace(/'/g, "\\'")}')">
        <div class="alt-grade" style="color:${gradeColor(a.grade)}">${a.grade}</div>
        <div class="alt-name">${a.name}</div>
        <div class="alt-reason">${a.reason}</div>
      </div>
    `).join('');
  }

  const saveBtn = document.getElementById('saveBtn');
  if (saveBtn) {
    saveBtn.innerHTML = '&#128229; Save to Dashboard';
    saveBtn.classList.remove('saved');
    saveBtn.disabled = false;
  }

  const resultCard = document.getElementById('resultCard');
  if (resultCard) {
    resultCard.style.display = 'block';
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* =========================================================
   Save History
   ========================================================= */

function saveToHistory() {
  if (!currentResult) return;

  let history = getHistory();

  const cleanResult = { ...currentResult };
  delete cleanResult._offData;

  history.unshift({ ...cleanResult, ts: Date.now() });

  if (history.length > 20) {
    history = history.slice(0, 20);
  }

  setHistory(history);
  showToast('Added to your dashboard!');
}

/* =========================================================
   Event Listeners
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('searchInput');
  if (input) {
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') runSearch();
    });
  }
  updateNavCounter();
});
