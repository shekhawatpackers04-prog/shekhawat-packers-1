// =========================================================================
// SHEKHAWAT PACKERS - PRODUCT DATA
// =========================================================================

const PRODUCTS_DATA = [
  {
    id: 'corrugated-boxes',
    name: 'Corrugated Shipping Boxes',
    category: 'boxes',
    categoryName: 'Corrugated Boxes',
    tagline: 'Heavy-duty 3-ply, 5-ply & 7-ply boxes for shipping & storage',
    badge: 'Best Seller',
    badgeType: 'popular',
    icon: 'fa-box',
    imageSvg: `<svg viewBox="0 0 200 200" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="boxGrad" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
          <stop stop-color="#D97706" />
          <stop offset="1" stop-color="#B45309" />
        </linearGradient>
        <linearGradient id="boxFlap" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FBBF24" />
          <stop offset="1" stop-color="#D97706" />
        </linearGradient>
      </defs>
      <path d="M100 25 L175 65 L175 145 L100 185 L25 145 L25 65 Z" fill="url(#boxGrad)" stroke="#78350F" stroke-width="3"/>
      <path d="M100 25 L175 65 L100 105 L25 65 Z" fill="url(#boxFlap)" stroke="#78350F" stroke-width="2"/>
      <path d="M100 105 L100 185" stroke="#78350F" stroke-width="2.5"/>
      <path d="M100 25 L100 105" stroke="#92400E" stroke-width="2" stroke-dasharray="4 2"/>
      <path d="M25 65 L100 105 L175 65" stroke="#92400E" stroke-width="2"/>
      <!-- Tape detail -->
      <path d="M70 49 L130 81" stroke="#F59E0B" stroke-width="8" stroke-opacity="0.8"/>
      <!-- Handle slot -->
      <rect x="50" y="110" width="22" height="8" rx="4" fill="#78350F" opacity="0.6"/>
      <rect x="128" y="110" width="22" height="8" rx="4" fill="#78350F" opacity="0.6"/>
    </svg>`,
    description: 'Manufactured with high burst-strength kraft paper for maximum product protection during transit. Available in universal RSC (Regular Slotted Carton), die-cut, and custom printed formats.',
    specs: [
      { label: 'Ply Options', value: '3-Ply (Light), 5-Ply (Standard), 7-Ply (Heavy/Export)' },
      { label: 'Paper Quality', value: '100 - 250 GSM Virgin / Semi-Kraft Paper' },
      { label: 'Burst Factor (BF)', value: '16 BF, 18 BF, 22 BF, 28 BF Available' },
      { label: 'Sizes Available', value: 'All standard & customized sizes (e.g., 6"x6"x6" to 30"x24"x24")' },
      { label: 'Color Options', value: 'Natural Brown Kraft, Golden Kraft, Bleached White' },
      { label: 'Custom Printing', value: '1-4 Color Flexo Brand & Barcode Printing Available' },
      { label: 'MOQ (Minimum Order)', value: '100 pcs (Standard), 500 pcs (Custom Print)' }
    ],
    applications: ['E-Commerce & Amazon/Flipkart Shipping', 'Garments & Apparel Packing (Gandhi Nagar Hub)', 'Industrial Equipment & Heavy Parts', 'Food & FMCG Secondary Packaging'],
    priceTier: 'Direct Factory Wholesale Rates (Per piece pricing upon size)'
  },
  {
    id: 'bopp-tapes',
    name: 'BOPP Self-Adhesive Tapes',
    category: 'tapes',
    categoryName: 'Adhesive Tapes',
    tagline: 'High tack acrylic adhesive tapes in Brown, Transparent & Custom Print',
    badge: 'High Demand',
    badgeType: 'demand',
    icon: 'fa-tape',
    imageSvg: `<svg viewBox="0 0 200 200" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tapeGrad" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
          <stop stop-color="#F59E0B" />
          <stop offset="1" stop-color="#D97706" />
        </linearGradient>
      </defs>
      <!-- Outer Roll -->
      <ellipse cx="100" cy="100" rx="75" ry="60" fill="url(#tapeGrad)" stroke="#B45309" stroke-width="4"/>
      <!-- Inner Core -->
      <ellipse cx="100" cy="100" rx="35" ry="28" fill="#FDFBF7" stroke="#B45309" stroke-width="3"/>
      <!-- Core Inner Hole -->
      <ellipse cx="100" cy="100" rx="25" ry="20" fill="#E5E7EB" stroke="#9CA3AF" stroke-width="2"/>
      <!-- Unrolled Strip -->
      <path d="M165 110 C180 120 170 160 110 168 C70 174 40 160 30 150" fill="none" stroke="#FBBF24" stroke-width="22" stroke-linecap="round" opacity="0.9"/>
      <!-- Highlights -->
      <ellipse cx="90" cy="70" rx="40" ry="12" fill="#FFFFFF" opacity="0.25"/>
    </svg>`,
    description: 'Premium biaxially oriented polypropylene (BOPP) carton sealing tapes with instant tack and high peel adhesion. Resistant to moisture, extreme temperatures, and rough handling.',
    specs: [
      { label: 'Colors Available', value: 'Transparent / Clear, Tan / Brown, Red, Green, Blue, Custom Printed' },
      { label: 'Tape Width', value: '1/2" (12mm), 1" (24mm), 2" (48mm), 3" (72mm)' },
      { label: 'Length per Roll', value: '40m, 50m, 65m, 100m, 200m, 500m (Jumbo/Machine Rolls)' },
      { label: 'Total Thickness', value: '38 Micron, 40 Micron, 45 Micron, 50 Micron (Heavy Duty)' },
      { label: 'Adhesive Type', value: 'Water-based Pressure Sensitive Acrylic Emulsion' },
      { label: 'Custom Branding', value: 'Custom logo, fragile warning & address printing available' },
      { label: 'Packaging', value: '6 Rolls per Tower / 72 Rolls per Box' }
    ],
    applications: ['Carton Box Sealing & Tamper-evident Packaging', 'Warehouse Bundling & Palletizing', 'Cold Storage & High Humidity Shipping', 'Brand Promotion via Custom Printed Tape'],
    priceTier: 'Wholesale Box-Rate Deals Available'
  },
  {
    id: 'stretch-film',
    name: 'LLDPE Stretch Film & Cling Wrap',
    category: 'films',
    categoryName: 'Stretch Films',
    tagline: 'High puncture resistance & 300% elongation pallet wrap',
    badge: 'Industrial Grade',
    badgeType: 'industrial',
    icon: 'fa-scroll',
    imageSvg: `<svg viewBox="0 0 200 200" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="filmGrad" x1="50" y1="30" x2="150" y2="170" gradientUnits="userSpaceOnUse">
          <stop stop-color="#E0F2FE" />
          <stop offset="0.5" stop-color="#BAE6FD" />
          <stop offset="1" stop-color="#7DD3FC" />
        </linearGradient>
      </defs>
      <!-- Film Cylinder -->
      <ellipse cx="100" cy="50" rx="55" ry="20" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>
      <rect x="45" y="50" width="110" height="95" fill="url(#filmGrad)" stroke="#0284C7" stroke-width="2"/>
      <ellipse cx="100" cy="145" rx="55" ry="20" fill="#0284C7" stroke="#0369A1" stroke-width="3"/>
      <!-- Inner core tube -->
      <ellipse cx="100" cy="50" rx="20" ry="7" fill="#78350F"/>
      <!-- Glossy streak reflections -->
      <line x1="70" y1="55" x2="70" y2="140" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
      <line x1="85" y1="58" x2="85" y2="135" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
      <!-- Stretch trail -->
      <path d="M150 90 Q175 110 160 160 Q130 185 80 180" fill="none" stroke="#BAE6FD" stroke-width="12" stroke-linecap="round" opacity="0.75"/>
    </svg>`,
    description: 'Cast and blown multilayer LLDPE stretch film engineered for load stability, water protection, and dust-proofing palletized shipments. Exceptional clarity and cling performance.',
    specs: [
      { label: 'Type', value: 'Manual Hand Roll & Automatic Machine Grade Stretch Wrap' },
      { label: 'Thickness', value: '18 Micron, 23 Micron, 29 Micron, 35 Micron' },
      { label: 'Roll Width', value: '100mm (Mini), 300mm, 450mm, 500mm, 600mm' },
      { label: 'Weight per Roll', value: '1.5 kg, 2.0 kg, 3.0 kg, 5.0 kg gross weights' },
      { label: 'Elongation', value: 'Up to 300% pre-stretch capability without tearing' },
      { label: 'Transparency', value: 'Ultra Clear Gloss / Black Security Wrap for opaque cover' }
    ],
    applications: ['Pallet Wrapping & Freight Stabilization', 'Garment Roll Wrapping & Moisture Protection', 'Furniture & Glass Scratch Prevention', 'Bulk Cargo Unitization'],
    priceTier: 'Per-Kg / Per-Roll Wholesale Bulk Slabs'
  },
  {
    id: 'jute-bags',
    name: 'Eco-Friendly Jute Bags & Hessian Sacks',
    category: 'bags',
    categoryName: 'Jute Bags',
    tagline: '100% biodegradable natural fiber heavy-duty packing sacks',
    badge: 'Eco Friendly',
    badgeType: 'eco',
    icon: 'fa-bag-shopping',
    imageSvg: `<svg viewBox="0 0 200 200" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="juteWeave" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 5 L10 5 M5 0 L5 10" stroke="#92400E" stroke-width="1.5" opacity="0.35"/>
        </pattern>
      </defs>
      <!-- Bag Body -->
      <path d="M45 70 L55 170 C55 180 145 180 145 170 L155 70 Z" fill="#D97706" stroke="#92400E" stroke-width="3"/>
      <path d="M45 70 L55 170 C55 180 145 180 145 170 L155 70 Z" fill="url(#juteWeave)"/>
      <!-- Bag Top Rim / Fold -->
      <ellipse cx="100" cy="70" rx="55" ry="14" fill="#B45309" stroke="#78350F" stroke-width="3"/>
      <ellipse cx="100" cy="68" rx="45" ry="10" fill="#92400E"/>
      <!-- Rope Ties / Handles -->
      <path d="M75 70 C75 35 125 35 125 70" fill="none" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/>
      <path d="M85 70 C85 45 115 45 115 70" fill="none" stroke="#78350F" stroke-width="2" stroke-linecap="round"/>
      <!-- Stitched Seam -->
      <path d="M55 170 L145 170" stroke="#451A03" stroke-width="3" stroke-dasharray="3 3"/>
    </svg>`,
    description: 'Durable, breathable, and reusable natural jute bags suitable for agricultural produce, grains, wholesale garment packing, hardware, and eco-friendly shopping packaging.',
    specs: [
      { label: 'Material', value: '100% Golden Natural Jute Fiber (Hessian / Burlap)' },
      { label: 'Capacity Options', value: '10 kg, 25 kg, 50 kg, 100 kg Bulk Gunny Sacks' },
      { label: 'Weave Density', value: 'Fine Hessian, Medium DW & Heavy Duty Twill Weave' },
      { label: 'Mouth / Seam', value: 'Hemmed mouth with heavy nylon/jute safety stitching' },
      { label: 'Handles', value: 'With or without reinforced cotton / jute loop handles' },
      { label: 'Custom Printing', value: 'Eco-friendly water-based screen printing available' }
    ],
    applications: ['Garment Consignments (Gandhi Nagar wholesale textiles)', 'Agricultural grains, pulses, spices, sugar, potatoes', 'Construction & Sand Bags', 'Sustainable Retail Branding'],
    priceTier: 'Bundle Packs (50 / 100 / 500 pcs)'
  },
  {
    id: 'plastic-bags',
    name: 'LDPE / HDPE Industrial Plastic Poly Bags',
    category: 'bags',
    categoryName: 'Plastic Poly Bags',
    tagline: 'High-clarity waterproof poly bags & transparent garment liners',
    badge: 'All Sizes',
    badgeType: 'standard',
    icon: 'fa-shield-halved',
    imageSvg: `<svg viewBox="0 0 200 200" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="polyGrad" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
          <stop stop-color="#E2E8F0" stop-opacity="0.8" />
          <stop offset="1" stop-color="#94A3B8" stop-opacity="0.5" />
        </linearGradient>
      </defs>
      <!-- Plastic Bag Silhouette with Punch Handle -->
      <path d="M50 45 L150 45 L155 170 C155 178 145 180 100 180 C55 180 45 178 45 170 Z" fill="url(#polyGrad)" stroke="#64748B" stroke-width="2.5"/>
      <!-- D-Cut / Punch Handle -->
      <rect x="80" y="60" width="40" height="14" rx="7" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>
      <!-- Bottom Seal Line -->
      <line x1="50" y1="168" x2="150" y2="168" stroke="#475569" stroke-width="2" stroke-dasharray="4 2"/>
      <!-- Translucent crease highlights -->
      <path d="M60 90 L85 165" stroke="#FFFFFF" stroke-width="3" opacity="0.6" stroke-linecap="round"/>
      <path d="M135 75 L120 155" stroke="#FFFFFF" stroke-width="2" opacity="0.4" stroke-linecap="round"/>
    </svg>`,
    description: 'High tensile strength virgin and recycled LDPE/HDPE poly bags designed for garment protection, dry-cleaning, parts segregation, and retail merchandise.',
    specs: [
      { label: 'Polymers', value: 'LDPE (Flexible & Glossy) / HDPE (Crisp & High Strength)' },
      { label: 'Bag Types', value: 'D-Cut, Loop Handle, Flap & Self-Adhesive Seal, Plain Liner' },
      { label: 'Thickness Range', value: '25 Micron to 150 Micron (Heavy Duty)' },
      { label: 'Available Sizes', value: '4"x6", 6"x8", 10"x12", 12"x18", 16"x20", 24"x36" & Custom' },
      { label: 'Color Options', value: 'Super Clear Transparent, Milky White, Black, Multi-color' },
      { label: 'Seal Strength', value: 'Thermal heat sealed bottom with leak-proof guarantee' }
    ],
    applications: ['Garment Packaging & Shirt/Jeans Covers', 'E-Commerce Courier Envelopes with POD jacket', 'Hardware Screws & Metal Parts Moisture Barrier', 'Retail Counter Bags'],
    priceTier: 'Per-Kg / Per-Thousand Pieces Wholesale'
  },
  {
    id: 'plastic-ropes',
    name: 'Virgin PP / Plastic Packing Ropes & Sutli',
    category: 'ropes',
    categoryName: 'Packaging Ropes & Twine',
    tagline: 'High knot-strength polypropylene ropes in vibrant colors',
    badge: 'Heavy Duty',
    badgeType: 'standard',
    icon: 'fa-grip-lines',
    imageSvg: `<svg viewBox="0 0 200 200" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ropeGrad" x1="30" y1="30" x2="170" y2="170" gradientUnits="userSpaceOnUse">
          <stop stop-color="#EF4444" />
          <stop offset="0.5" stop-color="#F59E0B" />
          <stop offset="1" stop-color="#10B981" />
        </linearGradient>
      </defs>
      <!-- Coil of Rope -->
      <ellipse cx="100" cy="115" rx="65" ry="35" fill="none" stroke="url(#ropeGrad)" stroke-width="16" stroke-dasharray="14 4"/>
      <ellipse cx="100" cy="100" rx="55" ry="30" fill="none" stroke="url(#ropeGrad)" stroke-width="16" stroke-dasharray="14 4"/>
      <ellipse cx="100" cy="85" rx="45" ry="25" fill="none" stroke="url(#ropeGrad)" stroke-width="16" stroke-dasharray="14 4"/>
      <!-- Binding Wrap -->
      <rect x="90" y="65" width="20" height="70" rx="4" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
      <line x1="90" y1="80" x2="110" y2="80" stroke="#F8FAFC" stroke-width="1.5"/>
      <line x1="90" y1="95" x2="110" y2="95" stroke="#F8FAFC" stroke-width="1.5"/>
      <line x1="90" y1="110" x2="110" y2="110" stroke="#F8FAFC" stroke-width="1.5"/>
    </svg>`,
    description: 'Virgin quality Polypropylene (PP) packaging ropes and plastic twine (sutli). Flexible, lightweight, water-resistant, and high tensile breaking load for heavy strapping.',
    specs: [
      { label: 'Material', value: '100% Virgin Grade Polypropylene (PP) / High Density PE' },
      { label: 'Colors', value: 'Yellow, Blue, Red, Green, White, Multi-color twisted' },
      { label: 'Diameter / Thickness', value: '2mm, 3mm, 4mm, 6mm, 8mm, 12mm' },
      { label: 'Coil Packing', value: '100g, 250g, 500g, 1 kg, 5 kg Bundles / Hank coils' },
      { label: 'Tensile Strength', value: 'High strength, knot-friendly, zero rot or mildew' }
    ],
    applications: ['Carton Box Bundling & Baling', 'Garment Cloth Bales Wrapping in Textile Markets', 'Transport Cargo Tiedowns & Household Tying'],
    priceTier: 'Per-Kg / Per-Bale Wholesale Rates'
  },
  {
    id: 'permanent-markers',
    name: 'Industrial Permanent & Bullet Tip Markers',
    category: 'accessories',
    categoryName: 'Packaging Accessories',
    tagline: 'Instant dry waterproof markers for carton labelling & tracking',
    badge: 'Budget Friendly',
    badgeType: 'budget',
    icon: 'fa-pen-to-square',
    imageSvg: `<svg viewBox="0 0 200 200" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Marker Body -->
      <rect x="65" y="60" width="30" height="95" rx="5" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
      <!-- Grip / Band -->
      <rect x="65" y="80" width="30" height="15" fill="#DC2626"/>
      <!-- Nib section -->
      <path d="M72 60 L80 30 L88 60 Z" fill="#DC2626"/>
      <path d="M76 30 L80 18 L84 30 Z" fill="#991B1B"/>
      <!-- Cap posted / side -->
      <rect x="115" y="50" width="32" height="60" rx="4" fill="#DC2626" stroke="#991B1B" stroke-width="2"/>
      <rect x="112" y="105" width="38" height="8" rx="2" fill="#B91C1C"/>
      <!-- Clip -->
      <path d="M147 60 L152 60 L152 95 L147 90 Z" fill="#CBD5E1"/>
    </svg>`,
    description: 'Smudge-proof, quick-drying permanent markers formulated for writing on corrugated boxes, plastic stretch films, BOPP tape, metal, and glass surfaces.',
    specs: [
      { label: 'Tip Types', value: 'Chisel Tip (1-5mm) & Bullet Tip (2mm)' },
      { label: 'Ink Colors', value: 'Black, Blue, Red, Green (Fade resistant & Waterproof)' },
      { label: 'Ink Formulation', value: 'Non-toxic, low odor, xylene-free quick drying ink' },
      { label: 'Packaging', value: 'Box of 10 / 12 pcs, Carton of 500 pcs' }
    ],
    applications: ['Carton Box Address & Batch Number Marking', 'Warehouse Inventory Bin Labeling', 'Quality Inspection Color Coding'],
    priceTier: 'Bulk Box Deals (10/50/100 packs)'
  },
  {
    id: 'rubber-bands',
    name: 'High Elasticity Industrial Rubber Bands',
    category: 'accessories',
    categoryName: 'Packaging Accessories',
    tagline: '100% natural rubber high-stretch bands for garment sorting',
    badge: 'High Stretch',
    badgeType: 'standard',
    icon: 'fa-circle-notch',
    imageSvg: `<svg viewBox="0 0 200 200" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Looped Bands -->
      <ellipse cx="90" cy="90" rx="55" ry="30" transform="rotate(-25 90 90)" fill="none" stroke="#F59E0B" stroke-width="8"/>
      <ellipse cx="110" cy="110" rx="50" ry="25" transform="rotate(35 110 110)" fill="none" stroke="#EF4444" stroke-width="8"/>
      <ellipse cx="100" cy="100" rx="45" ry="22" transform="rotate(-5 100 100)" fill="none" stroke="#10B981" stroke-width="8"/>
    </svg>`,
    description: 'High tensile natural latex rubber bands that retain elasticity over long storage periods. Ideal for organizing garments, currency, stationery, and small components.',
    specs: [
      { label: 'Material', value: 'Natural High-Grade Rubber Latex' },
      { label: 'Sizes Available', value: '1.5 Inch, 2.0 Inch, 3.0 Inch & Heavy Duty Thick Bands' },
      { label: 'Colors', value: 'Natural Yellow, Red, Green, Fluorescent Assorted' },
      { label: 'Packing Slabs', value: '500g, 1 kg, 25 kg Wholesale Gunny Bags' }
    ],
    applications: ['Garment Fold Bundling in Gandhi Nagar factories', 'Stationery, Bill & Invoice Bundling', 'Agricultural Produce Bunching'],
    priceTier: 'Per-Kg Wholesale Rates'
  }
];

// Helper to get product by ID
function getProductById(id) {
  return PRODUCTS_DATA.find(p => p.id === id);
}

// Category lists
const PRODUCT_CATEGORIES = [
  { id: 'all', name: 'All Products', icon: 'fa-boxes-stacked' },
  { id: 'boxes', name: 'Corrugated Boxes', icon: 'fa-box' },
  { id: 'tapes', name: 'BOPP Tapes', icon: 'fa-tape' },
  { id: 'films', name: 'Stretch Films', icon: 'fa-scroll' },
  { id: 'bags', name: 'Jute & Poly Bags', icon: 'fa-bag-shopping' },
  { id: 'ropes', name: 'Packaging Ropes', icon: 'fa-grip-lines' },
  { id: 'accessories', name: 'Accessories & Markers', icon: 'fa-pen-to-square' }
];
