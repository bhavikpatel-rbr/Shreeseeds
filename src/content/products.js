// Default seed catalog. Copied into the database by `npm run db:seed`;
// the admin panel edits the database copy.
export const DEFAULT_PRODUCTS = [
  // Cereals
  {
    id: 'cereal-wheat',
    name: 'Shree Wheat Gold (Research)',
    category: 'cereals',
    categoryLabel: 'Cereal Crop Seeds',
    image: '/hero_field.png',
    yield: '22 - 25 Quintals / Acre',
    duration: '115 - 125 Days',
    spacing: '22.5 cm rows',
    benefits: 'High tillering, bold golden grains, excellent gluten strength, rust immune.',
    seedRate: '40 kg / Acre',
    packaging: '40 kg Laminated Bag',
    cropsRepresented: 'Wheat, Millets (Bajra), Maize, Sorghum, Rice'
  },
  {
    id: 'cereal-bajra',
    name: 'Shree Bajra Super Hybrid',
    category: 'cereals',
    categoryLabel: 'Cereal Crop Seeds',
    image: '/hero_field.png',
    yield: '14 - 18 Quintals / Acre',
    duration: '85 - 90 Days',
    spacing: '45 cm x 15 cm',
    benefits: 'Long compact earheads, high fodder yield, excellent heat tolerance during flowering.',
    seedRate: '1.5 - 2.0 kg / Acre',
    packaging: '1.5 kg / 3 kg Packets',
    cropsRepresented: 'Wheat, Millets, Maize, Sorghum, Rice'
  },
  
  // Pulses
  {
    id: 'pulse-chickpea',
    name: 'Shree Chickpea (Chana-Research)',
    category: 'pulses',
    categoryLabel: 'Pulses Crop Seeds',
    image: '/lab_research.png',
    yield: '8 - 10 Quintals / Acre',
    duration: '100 - 110 Days',
    spacing: '30 cm x 10 cm',
    benefits: 'Extra-bold grain size, high wilt resistance, high branching nodes.',
    seedRate: '30 - 35 kg / Acre',
    packaging: '20 kg / 30 kg Bags',
    cropsRepresented: 'Chickpeas, Moong, Urad, Pigeon Pea, Cow Pea'
  },
  {
    id: 'pulse-moong',
    name: 'Shree Moong Samrat Hybrid',
    category: 'pulses',
    categoryLabel: 'Pulses Crop Seeds',
    image: '/lab_research.png',
    yield: '5 - 6 Quintals / Acre',
    duration: '60 - 65 Days',
    spacing: '30 cm x 10 cm',
    benefits: 'Glossy green grains, synchronous maturity pods, Yellow Mosaic Virus tolerance.',
    seedRate: '8 kg / Acre',
    packaging: '1 kg / 5 kg Bags',
    cropsRepresented: 'Chickpeas, Moong, Urad, Pigeon Pea, Cow Pea'
  },

  // Oilseeds
  {
    id: 'oilseed-castor',
    name: 'Shree Castor Super-11 (Hybrid)',
    category: 'oil',
    categoryLabel: 'Oil Seeds Crop',
    image: '/castor_crop.png',
    yield: '16 - 18 Quintals / Acre',
    duration: '170 - 185 Days',
    spacing: '150 cm x 60 cm',
    benefits: 'Prominent branching spikes, superb oil extraction ratio (48%+), drought resilient.',
    seedRate: '2.0 kg / Acre',
    packaging: '2 kg Bag with inner barrier',
    cropsRepresented: 'Soybean, Groundnut, Mustard, Sesame, Castor'
  },
  {
    id: 'oilseed-mustard',
    name: 'Shree Mustard Kranti Gold',
    category: 'oil',
    categoryLabel: 'Oil Seeds Crop',
    image: '/castor_crop.png',
    yield: '9 - 11 Quintals / Acre',
    duration: '110 Days',
    spacing: '30 cm x 10 cm',
    benefits: 'High branching from root base, bold black seeds, high oil content (42%+).',
    seedRate: '1.5 - 2.0 kg / Acre',
    packaging: '1 kg / 2 kg Bags',
    cropsRepresented: 'Soybean, Groundnut, Mustard, Sesame, Castor'
  },

  // Fibre
  {
    id: 'fibre-cotton',
    name: 'Shree Cotton Gold (Hybrid BT)',
    category: 'fibre',
    categoryLabel: 'Fibre Crop Seeds',
    image: '/cotton_crop.png',
    yield: '12 - 15 Quintals / Acre',
    duration: '160 - 170 Days',
    spacing: '120 cm x 60 cm',
    benefits: 'Heavy boll size (5.5g - 6g), superb sucking pest tolerance, excellent staple length.',
    seedRate: '900 grams / Acre',
    packaging: '450g / 900g Sealed Pouches',
    cropsRepresented: 'Cotton (Kapash)'
  },

  // Vegetables
  {
    id: 'veg-okra',
    name: 'Shree Okra (Bhindi) Green-9',
    category: 'vegetables',
    categoryLabel: 'Vegetable Crop Seeds',
    image: '/cotton_crop.png',
    yield: '80 - 100 Quintals / Acre',
    duration: '110 - 120 Days',
    spacing: '60 cm x 30 cm',
    benefits: 'Lush dark green slender pods, slow seed development, superb YVMV immunity.',
    seedRate: '2.5 - 3.0 kg / Acre',
    packaging: '250g / 500g / 1kg Pouches',
    cropsRepresented: 'Okra, Cucumber, Bitter Gourd, Bottle Gourd, Ridge Gourd, Carrot, Radish, Onion, Guar, Tomato'
  },
  {
    id: 'veg-tomato',
    name: 'Shree Tomato Red Ruby',
    category: 'vegetables',
    categoryLabel: 'Vegetable Crop Seeds',
    image: '/cotton_crop.png',
    yield: '180 - 220 Quintals / Acre',
    duration: '135 - 145 Days',
    spacing: '90 cm x 45 cm',
    benefits: 'Extra firm bolls, uniform deep red coloring, high tolerance to leaf curl virus.',
    seedRate: '150 - 200 grams / Acre',
    packaging: '50g / 100g Packets',
    cropsRepresented: 'Okra, Cucumber, Bitter Gourd, Bottle Gourd, Ridge Gourd, Carrot, Radish, Onion, Guar, Tomato'
  },

  // Spices
  {
    id: 'spice-cumin',
    name: 'Shree Cumin Gold (Jeera-Research)',
    category: 'spices',
    categoryLabel: 'Spices Crop Seeds',
    image: '/cumin_crop.png',
    yield: '4 - 5 Quintals / Acre',
    duration: '105 - 115 Days',
    spacing: '30 cm x 10 cm',
    benefits: 'Superb volatile essential oil strength, bold seeds, exceptional wilt resistance.',
    seedRate: '5.0 kg / Acre',
    packaging: '5 kg / 10 kg Bags',
    cropsRepresented: 'Cumin, Coriander, Fenugreek'
  }
];
