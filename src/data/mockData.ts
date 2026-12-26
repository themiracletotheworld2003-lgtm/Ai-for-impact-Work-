import {
  DistanceBand,
  Product,
  ProductCategory,
  TrustCheckRecordItem,
} from '../types';

export const BRAND_IMAGES = {
  hero: '/src/assets/images/hero_fresh_market_basket_1798216670490.jpg',
  meat: '/src/assets/images/category_meat_poultry_1798216668361.jpg',
  fish: '/src/assets/images/category_fish_seafood_1798216669406.jpg',
  grains: '/src/assets/images/category_grains_foodstuff_1798216670706.jpg',
  produce: '/src/assets/images/category_vegetables_produce_1798216670981.jpg',
  freshpack: '/src/assets/images/freshpack_delivery_system_1798216670078.jpg',
} as const;

export const WHATSAPP_NUMBER = '07031606775';
export const WHATSAPP_BASE_URL = 'https://wa.me/2347031606775';
export const DEPOSIT_RATE = 0.5; // Illustrative prototype assumption (50%)

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function calculateProcurementFee(subtotal: number): number {
  if (subtotal <= 0) return 0;
  if (subtotal < 10000) return 500;
  if (subtotal <= 25000) return 1000;
  if (subtotal <= 50000) return 1500;
  return 2000;
}

export const DISTANCE_BANDS: Array<{
  id: DistanceBand;
  label: string;
  rangeText: string;
  fee: number | null;
}> = [
  { id: '0-5', label: '0–5 km', rangeText: 'Illustrative inner radius', fee: 1000 },
  { id: '5-10', label: '5–10 km', rangeText: 'Illustrative mid radius', fee: 1500 },
  { id: '10-15', label: '10–15 km', rangeText: 'Illustrative outer radius', fee: 2000 },
  { id: 'above-15', label: 'Above 15 km', rangeText: 'Custom quote', fee: null },
];

export function getDeliveryFee(band: DistanceBand): number | null {
  return DISTANCE_BANDS.find((b) => b.id === band)?.fee ?? 1000;
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return WHATSAPP_BASE_URL;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'meat-poultry',
    name: 'Meat and Poultry',
    shortName: 'Meat & Poultry',
    description: 'Beef, chicken, turkey, and freshly cut portions packed in sealed food-grade trays.',
    image: BRAND_IMAGES.meat,
    accentLabel: 'Weight-sensitive',
  },
  {
    id: 'fish-seafood',
    name: 'Fish and Seafood',
    shortName: 'Fish & Seafood',
    description: 'Fresh fish and selected seafood kept chilled and sealed in leak-resistant containers.',
    image: BRAND_IMAGES.fish,
    accentLabel: 'Weight-sensitive',
  },
  {
    id: 'grains-foodstuff',
    name: 'Grains and Foodstuff',
    shortName: 'Grains & Foodstuff',
    description: 'Long-grain rice, honey beans, garri, and everyday pantry staples sealed for freshness.',
    image: BRAND_IMAGES.grains,
    accentLabel: 'Dry-goods staging',
  },
  {
    id: 'vegetables-produce',
    name: 'Vegetables and Produce',
    shortName: 'Produce',
    description: 'Ripe tomatoes, scotch bonnet peppers, red onions, leafy greens, and plantains.',
    image: BRAND_IMAGES.produce,
    accentLabel: 'Breathable packing',
  },
  {
    id: 'cooking-ingredients',
    name: 'Cooking Ingredients',
    shortName: 'Cooking Essentials',
    description: 'Palm oil, groundnut oil, seasoning essentials, and core kitchen cooking items.',
    accentLabel: 'Sealed bottles & packs',
  },
  {
    id: 'household-essentials',
    name: 'Household Essentials',
    shortName: 'Household',
    description: 'Everyday cleaning supplies, kitchen wraps, paper goods, and home staples.',
    accentLabel: 'Separate packing',
  },
];

export const SAMPLE_PRODUCTS: Product[] = [
  // Meat & Poultry
  {
    id: 'mp-chicken-whole',
    name: 'Fresh Dressed Chicken (Cut)',
    categoryId: 'meat-poultry',
    categoryLabel: 'Meat & Poultry',
    unit: 'per kg',
    indicativePrice: 4800,
    availability: 'Subject to market sourcing',
    weightSensitive: true,
    description: 'Freshly dressed chicken portions packed in sealed food-grade containers.',
    image: BRAND_IMAGES.meat,
    visualTone: 'meat',
  },
  {
    id: 'mp-beef-lean',
    name: 'Fresh Lean Beef Cuts',
    categoryId: 'meat-poultry',
    categoryLabel: 'Meat & Poultry',
    unit: 'per kg',
    indicativePrice: 6500,
    availability: 'Subject to market sourcing',
    weightSensitive: true,
    description: 'Trimmed red beef cuts selected for stews, soups, and family meals.',
    image: BRAND_IMAGES.meat,
    visualTone: 'meat',
  },
  {
    id: 'mp-turkey-cuts',
    name: 'Turkey Drumsticks & Cuts',
    categoryId: 'meat-poultry',
    categoryLabel: 'Meat & Poultry',
    unit: 'per kg',
    indicativePrice: 7200,
    availability: 'Subject to market sourcing',
    weightSensitive: true,
    description: 'Firm, meaty turkey cuts weighed digitally prior to approval.',
    image: BRAND_IMAGES.meat,
    visualTone: 'meat',
  },
  // Fish & Seafood
  {
    id: 'fs-fresh-fish',
    name: 'Fresh Croaker / Table Fish',
    categoryId: 'fish-seafood',
    categoryLabel: 'Fish & Seafood',
    unit: 'per kg',
    indicativePrice: 5500,
    availability: 'Subject to market sourcing',
    weightSensitive: true,
    description: 'Fresh whole coastal fish packed chilled in leak-resistant containers.',
    image: BRAND_IMAGES.fish,
    visualTone: 'fish',
  },
  {
    id: 'fs-mackerel',
    name: 'Titus (Atlantic Mackerel)',
    categoryId: 'fish-seafood',
    categoryLabel: 'Fish & Seafood',
    unit: 'per kg',
    indicativePrice: 4600,
    availability: 'Subject to market sourcing',
    weightSensitive: true,
    description: 'Whole mackerel selected for firm texture and fresh appearance.',
    image: BRAND_IMAGES.fish,
    visualTone: 'fish',
  },
  {
    id: 'fs-crayfish',
    name: 'Clean Dried Crayfish',
    categoryId: 'fish-seafood',
    categoryLabel: 'Fish & Seafood',
    unit: 'paint rubber (approx. measure)',
    indicativePrice: 6800,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Dry whole crayfish sealed cleanly to preserve aroma and protect other items.',
    image: BRAND_IMAGES.fish,
    visualTone: 'fish',
  },
  // Grains & Foodstuff
  {
    id: 'gf-rice-5kg',
    name: 'Long-Grain Parboiled Rice',
    categoryId: 'grains-foodstuff',
    categoryLabel: 'Grains & Foodstuff',
    unit: '5 kg bag',
    indicativePrice: 9800,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Clean, stone-free long-grain parboiled rice in a sealed food-grade pack.',
    image: BRAND_IMAGES.grains,
    visualTone: 'grains',
  },
  {
    id: 'gf-honey-beans',
    name: 'Oloyin Honey Beans',
    categoryId: 'grains-foodstuff',
    categoryLabel: 'Grains & Foodstuff',
    unit: 'derica (approx. 2.5 kg)',
    indicativePrice: 3600,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Sweet brown honey beans inspected for cleanliness and packed dry.',
    image: BRAND_IMAGES.grains,
    visualTone: 'grains',
  },
  {
    id: 'gf-garri-yellow',
    name: 'Fine Yellow Garri',
    categoryId: 'grains-foodstuff',
    categoryLabel: 'Grains & Foodstuff',
    unit: 'paint rubber (approx. measure)',
    indicativePrice: 3400,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Dry, finely toasted yellow garri sealed to guard against moisture.',
    image: BRAND_IMAGES.grains,
    visualTone: 'grains',
  },
  {
    id: 'gf-semolina',
    name: 'Semolina Flour Pack',
    categoryId: 'grains-foodstuff',
    categoryLabel: 'Grains & Foodstuff',
    unit: '2 kg pack',
    indicativePrice: 3200,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Sealed pantry pack for smooth everyday swallow preparation.',
    image: BRAND_IMAGES.grains,
    visualTone: 'grains',
  },
  // Vegetables & Produce
  {
    id: 'vp-tomatoes',
    name: 'Fresh Plum Tomatoes',
    categoryId: 'vegetables-produce',
    categoryLabel: 'Vegetables & Produce',
    unit: 'medium basket portion',
    indicativePrice: 3500,
    availability: 'Subject to market sourcing',
    weightSensitive: true,
    description: 'Firm, ripe tomatoes sorted carefully to reduce bruising during transit.',
    image: BRAND_IMAGES.produce,
    visualTone: 'produce',
  },
  {
    id: 'vp-pepper-mix',
    name: 'Scotch Bonnet Pepper (Atarodo)',
    categoryId: 'vegetables-produce',
    categoryLabel: 'Vegetables & Produce',
    unit: '500 g bag',
    indicativePrice: 1800,
    availability: 'Subject to market sourcing',
    weightSensitive: true,
    description: 'Fresh red and yellow scotch bonnet peppers packed in breathable bags.',
    image: BRAND_IMAGES.produce,
    visualTone: 'produce',
  },
  {
    id: 'vp-onions',
    name: 'Red Onions',
    categoryId: 'vegetables-produce',
    categoryLabel: 'Vegetables & Produce',
    unit: '1 kg bag',
    indicativePrice: 2100,
    availability: 'Illustrative availability',
    weightSensitive: true,
    description: 'Crisp, dry-skinned red onions sourced and sorted by size.',
    image: BRAND_IMAGES.produce,
    visualTone: 'produce',
  },
  {
    id: 'vp-plantain',
    name: 'Ripe & Half-Ripe Plantains',
    categoryId: 'vegetables-produce',
    categoryLabel: 'Vegetables & Produce',
    unit: 'bunch (5–6 fingers)',
    indicativePrice: 4000,
    availability: 'Subject to market sourcing',
    weightSensitive: false,
    description: 'Firm plantain fingers selected to match your preferred ripeness note.',
    image: BRAND_IMAGES.produce,
    visualTone: 'produce',
  },
  // Cooking Ingredients
  {
    id: 'ci-palm-oil',
    name: 'Unrefined Red Palm Oil',
    categoryId: 'cooking-ingredients',
    categoryLabel: 'Cooking Ingredients',
    unit: '1 litre sealed bottle',
    indicativePrice: 2800,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Sealed upright bottle packed separately to prevent leaks in transit.',
    visualTone: 'oil',
  },
  {
    id: 'ci-groundnut-oil',
    name: 'Golden Groundnut / Vegetable Oil',
    categoryId: 'cooking-ingredients',
    categoryLabel: 'Cooking Ingredients',
    unit: '1 litre bottle',
    indicativePrice: 3200,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Clean cooking oil suited for frying, stews, and everyday dishes.',
    visualTone: 'oil',
  },
  {
    id: 'ci-seasoning-pack',
    name: 'Seasoning Cubes & Spice Set',
    categoryId: 'cooking-ingredients',
    categoryLabel: 'Cooking Ingredients',
    unit: 'bundle (cubes, curry, thyme)',
    indicativePrice: 2400,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Pantry seasoning essentials grouped neatly in a sealed dry pouch.',
    visualTone: 'oil',
  },
  // Household Essentials
  {
    id: 'he-dish-liquid',
    name: 'Dishwashing Liquid',
    categoryId: 'household-essentials',
    categoryLabel: 'Household Essentials',
    unit: '750 ml bottle',
    indicativePrice: 1900,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Packed apart from fresh foods inside a separate branded bag.',
    visualTone: 'household',
  },
  {
    id: 'he-paper-towels',
    name: 'Kitchen Paper Towels',
    categoryId: 'household-essentials',
    categoryLabel: 'Household Essentials',
    unit: 'pack of 2 rolls',
    indicativePrice: 2200,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Absorbent everyday kitchen rolls kept completely dry during delivery.',
    visualTone: 'household',
  },
  {
    id: 'he-foil-wrap',
    name: 'Food Storage Foil & Cling Wrap',
    categoryId: 'household-essentials',
    categoryLabel: 'Household Essentials',
    unit: 'combo pack',
    indicativePrice: 3500,
    availability: 'Illustrative availability',
    weightSensitive: false,
    description: 'Protective kitchen wrap rolls for home food storage and preparation.',
    visualTone: 'household',
  },
];

// Exact sample verification record specified by PRD Section 5.1
export const TRUSTCHECK_SAMPLE_ITEMS: TrustCheckRecordItem[] = [
  {
    id: 'tc-chicken',
    name: 'Chicken',
    category: 'Meat & Poultry',
    requestedQty: 2,
    verifiedQty: 2.05,
    unit: 'kg',
    estimatedUnitPrice: 4800,
    actualUnitPrice: 4800,
    conditionCheck: 'Visual inspection complete — firm texture, clean trim, no visible defects.',
    packagingPlan: 'Food-grade, sealed container',
    scaleReadingNote: 'Digital scale reading: 2.05 kg (+0.05 kg variance)',
    image: BRAND_IMAGES.meat,
    status: 'Weight Variance Noted',
    inspectorNote: 'Slightly over requested weight by 0.05 kg to avoid splitting a full portion.',
  },
  {
    id: 'tc-beef',
    name: 'Beef',
    category: 'Meat & Poultry',
    requestedQty: 3,
    verifiedQty: 3,
    unit: 'kg',
    estimatedUnitPrice: 6500,
    actualUnitPrice: 6500,
    conditionCheck: 'Visual inspection complete — fresh deep red colour, lean cut as requested.',
    packagingPlan: 'Food-grade, sealed container',
    scaleReadingNote: 'Digital scale reading: 3.00 kg (exact match)',
    image: BRAND_IMAGES.meat,
    status: 'Verified',
    inspectorNote: 'Matched requested specification and exact target weight.',
  },
  {
    id: 'tc-fish',
    name: 'Fish',
    category: 'Fish & Seafood',
    requestedQty: 2,
    verifiedQty: 1.95,
    unit: 'kg',
    estimatedUnitPrice: 5500,
    actualUnitPrice: 5500,
    conditionCheck: 'Visual inspection complete — clear eyes, bright scales, chilled handling.',
    packagingPlan: 'Leak-resistant sealed container',
    scaleReadingNote: 'Digital scale reading: 1.95 kg (-0.05 kg variance)',
    image: BRAND_IMAGES.fish,
    status: 'Weight Variance Noted',
    inspectorNote: 'Whole fish selection weighed 0.05 kg below request; final cost reflects 1.95 kg.',
  },
];

export const FRESHPACK_SPECIFICATIONS = [
  {
    id: 'fp-meat',
    groceryType: 'Meat',
    approach: 'Food-grade, sealed containers',
    detail: 'Keeps meat portions contained, separated from ready-to-eat items, and tidy on arrival.',
    handling: 'Temp-sensitive staging before dispatch',
  },
  {
    id: 'fp-fish',
    groceryType: 'Fish',
    approach: 'Leak-resistant sealed containers',
    detail: 'Designed to prevent moisture transfer and odours from affecting grains or produce.',
    handling: 'Carried inside insulated cold boxes',
  },
  {
    id: 'fp-vegetables',
    groceryType: 'Vegetables',
    approach: 'Suitable breathable produce bags where appropriate',
    detail: 'Helps leafy greens, peppers, and tomatoes breathe instead of trapping excess condensation.',
    handling: 'Cushioned top-layer placement',
  },
  {
    id: 'fp-grains',
    groceryType: 'Rice and grains',
    approach: 'Sealed food-grade bags',
    detail: 'Protects rice, beans, and garri from moisture, spills, and handling dust.',
    handling: 'Separate dry-goods staging area',
  },
  {
    id: 'fp-general',
    groceryType: 'General groceries',
    approach: 'Strong branded shopping bags',
    detail: 'Household essentials and sealed cooking items are grouped separately from fresh food.',
    handling: 'Final seal and order label check',
  },
];

export const CUSTOMER_JOURNEY_STAGES = [
  {
    stage: 1,
    title: 'Discover',
    shortDesc: 'Visit the website and choose the grocery catalogue or custom shopping list.',
    phase: 'Order Entry',
  },
  {
    stage: 2,
    title: 'Build order',
    shortDesc: 'Select items, quantities, special notes, and delivery preference.',
    phase: 'Order Entry',
  },
  {
    stage: 3,
    title: 'Estimate',
    shortDesc: 'Review indicative grocery cost, procurement service fee, and delivery estimate.',
    phase: 'Estimate & Deposit',
  },
  {
    stage: 4,
    title: 'Deposit',
    shortDesc: 'Simulate payment of an illustrative 50% deposit to initiate procurement.',
    phase: 'Estimate & Deposit',
  },
  {
    stage: 5,
    title: 'Procure',
    shortDesc: 'Faith Line coordinates purchases through existing local vendors rather than holding large inventory.',
    phase: 'Sourcing & Checks',
  },
  {
    stage: 6,
    title: 'FL TrustCheck',
    shortDesc: 'Weight-sensitive items are weighed digitally; condition, photographs, and actual prices are recorded.',
    phase: 'Sourcing & Checks',
  },
  {
    stage: 7,
    title: 'Approve',
    shortDesc: 'Customer reviews the final verified order summary and approves before fulfilment.',
    phase: 'Approval & Settlement',
  },
  {
    stage: 8,
    title: 'Balance',
    shortDesc: 'Simulate settlement of the remaining balance based on the approved final total.',
    phase: 'Approval & Settlement',
  },
  {
    stage: 9,
    title: 'FL FreshPack',
    shortDesc: 'Items are sorted and sealed by grocery type with dry-goods and cold-box separation.',
    phase: 'Packaging & Dispatch',
  },
  {
    stage: 10,
    title: 'Dispatch',
    shortDesc: 'Assign a simulated rider route — either on-demand or grouped neighbourhood batch delivery.',
    phase: 'Packaging & Dispatch',
  },
  {
    stage: 11,
    title: 'Complete',
    shortDesc: 'Display simulated delivery confirmation and proof of delivery summary.',
    phase: 'Delivery Complete',
  },
];

export const EIGHT_STEP_OVERVIEW = [
  {
    step: '01',
    title: 'Browse groceries or submit a shopping list',
    detail: 'Pick sample items from the catalogue or enter your own list with units and notes.',
  },
  {
    step: '02',
    title: 'Review the estimated order',
    detail: 'See indicative grocery cost, tiered service fee, and distance-based delivery estimate separately.',
  },
  {
    step: '03',
    title: 'Make the proposed deposit',
    detail: 'A deposit initiates sourcing. This prototype demonstrates an illustrative 50% deposit assumption.',
  },
  {
    step: '04',
    title: 'Faith Line coordinates procurement',
    detail: 'Purchases are coordinated through existing vendors to support freshness and flexibility.',
  },
  {
    step: '05',
    title: 'FL TrustCheck verifies the products',
    detail: 'Products are digitally weighed, visually inspected, photographed, and logged with actual prices.',
  },
  {
    step: '06',
    title: 'Customer reviews and approves the final order',
    detail: 'You see requested versus verified quantities before approving and settling the balance.',
  },
  {
    step: '07',
    title: 'FL FreshPack prepares the groceries',
    detail: 'Meat, fish, produce, grains, and household goods are separated and packed appropriately.',
  },
  {
    step: '08',
    title: 'Biker dispatch delivers the order',
    detail: 'Dispatched via on-demand rider or scheduled neighbourhood batch delivery route.',
  },
];

export const ILLUSTRATIVE_BATCH_GROUPS = [
  {
    cluster: 'Illustrative Cluster A',
    areaExample: 'Example: Old GRA / New GRA vicinity',
    orders: ['Order #FL-204 (Demo)', 'Order #FL-207 (Demo)', 'Order #FL-211 (Demo)'],
    windowLabel: 'Illustrative Scheduled Window',
    note: 'Example grouping only — not a confirmed coverage zone or active timetable.',
  },
  {
    cluster: 'Illustrative Cluster B',
    areaExample: 'Example: Woji / Peter Odili Rd vicinity',
    orders: ['Order #FL-205 (Demo)', 'Order #FL-209 (Demo)'],
    windowLabel: 'Illustrative Scheduled Window',
    note: 'Example grouping only — not a confirmed coverage zone or active timetable.',
  },
  {
    cluster: 'Illustrative Cluster C',
    areaExample: 'Example: Trans-Amadi / Rumuola vicinity',
    orders: ['Order #FL-206 (Demo)', 'Order #FL-212 (Demo)', 'Order #FL-214 (Demo)'],
    windowLabel: 'Illustrative Scheduled Window',
    note: 'Example grouping only — not a confirmed coverage zone or active timetable.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is Faith Line Groceries currently taking live orders?',
    answer:
      'No. This website is a competition prototype demonstrating a proposed grocery procurement and delivery service concept for Port Harcourt. No live payments, vendor inventory links, or real deliveries are operated through this site.',
  },
  {
    question: 'How does the proposed deposit model work?',
    answer:
      'Customers pay an initial deposit to initiate procurement before shopping begins, and settle the remaining balance after reviewing and approving the FL TrustCheck final summary. Because the final percentage is not yet confirmed, this prototype uses an illustrative 50% deposit assumption.',
  },
  {
    question: 'Why might final prices differ slightly from the catalogue estimate?',
    answer:
      'Fresh market items such as chicken, beef, and fish are weight-sensitive. Actual weights and market purchase prices are recorded during procurement and shared with you inside the FL TrustCheck summary for approval before dispatch.',
  },
  {
    question: 'Is FL TrustCheck a laboratory test or food safety certification?',
    answer:
      'No. FL TrustCheck represents a proposed visual inspection, digital weighing, photo documentation, and price transparency process performed before dispatch. It must not be viewed as laboratory testing or official food safety certification.',
  },
  {
    question: 'How does Neighbourhood Batch Delivery work?',
    answer:
      'Customers can select either on-demand delivery (subject to availability) or scheduled delivery. With scheduled delivery, orders headed to nearby Port Harcourt neighbourhoods can be grouped into a coordinated route, which may help lower individual delivery costs without promising a specific saving.',
  },
  {
    question: 'Can I order items that are not shown in the sample catalogue?',
    answer:
      'Yes. The Custom Shopping List page lets you enter any grocery item, quantity, unit or measurement, and special instructions—demonstrating how households can submit their exact market list.',
  },
];
