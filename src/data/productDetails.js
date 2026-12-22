import catArtCraft from '../assets/cat-art-craft.jpg'
import catNotebooks from '../assets/cat-notebooks.jpg'
import catPens from '../assets/cat-pens.jpg'
import catSchool from '../assets/cat-school.jpg'
import heroStationery from '../assets/hero-stationery.jpg'
import prodBrushMarkers from '../assets/prod-brush-markers.jpg'
import prodDeskCaddy from '../assets/prod-desk-caddy.jpg'
import prodFountainPen from '../assets/prod-fountain-pen.jpg'
import prodGelPens from '../assets/prod-gel-pens.jpg'
import prodRoyalNotebook from '../assets/prod-royal-notebook.jpg'
import prodSketchbook from '../assets/prod-sketchbook.jpg'
import prodSpiralBundle from '../assets/prod-spiral-bundle.jpg'
import prodStudyTote from '../assets/prod-study-tote.jpg'
import prodWatercolorSet from '../assets/prod-watercolor-set.jpg'
import promoBundle from '../assets/promo-bundle.jpg'
import { REVIEWS } from './reviews'

const CATEGORY_DEFAULTS = {
  'notebooks-diaries': {
    variants: [
      { id: 'royal-blue', label: 'Royal Blue', swatch: '#243D75' },
      { id: 'warm-cream', label: 'Warm Cream', swatch: '#EFE0C4' },
      { id: 'sage-green', label: 'Sage Green', swatch: '#45A58C' },
      { id: 'amber-orange', label: 'Amber', swatch: '#F5A623' },
    ],
    variantLabel: 'Cover Tone',
    highlights: [
      'Thick fountain-pen friendly ivory paper that resists ghosting and bleed',
      'Lay-flat thread-bound spine designed for effortless left- and right-hand writing',
      'Durable textured cover with coordinated ribbon bookmark for quick page access',
      'Acid-free archival sheets keep notes, sketches, and entries crisp over time',
    ],
    inTheBox: ['1 x Hardcover Notebook / Journal', '1 x Printed Krishna Stationery Care Card', 'Protective kraft paper sleeve'],
    specs: [
      { label: 'Binding', value: 'Smyth-sewn lay-flat hardcover' },
      { label: 'Paper Tone', value: 'Warm ivory (low-glare)' },
      { label: 'Ideal For', value: 'Journaling, lectures, daily planning' },
      { label: 'Pen Compatibility', value: 'Fountain, gel, ballpoint & fine liner' },
      { label: 'Country of Origin', value: 'India' },
    ],
    fallbackGallery: [heroStationery, catNotebooks],
  },
  'pens-pencils': {
    variants: [
      { id: 'royal-ink', label: 'Royal Blue Ink', swatch: '#243D75' },
      { id: 'classic-black', label: 'Classic Black', swatch: '#1B253A' },
      { id: 'teal-green', label: 'Teal Ink', swatch: '#45A58C' },
    ],
    variantLabel: 'Ink / Finish',
    highlights: [
      'Precision-engineered tip delivers skip-free, consistent ink flow from the first stroke',
      'Quick-drying formula helps prevent smudges during fast note-taking or left-handed writing',
      'Ergonomic balanced barrel reduces hand fatigue during long study or work sessions',
      'Refill-friendly design built for reliable everyday performance',
    ],
    inTheBox: ['Curated writing set as pictured', 'Protective inner tray', 'Usage & storage tip card'],
    specs: [
      { label: 'Tip / Nib Size', value: '0.5 mm fine / smooth balanced flow' },
      { label: 'Grip Feel', value: 'Matte balanced barrel' },
      { label: 'Ideal For', value: 'Exams, office notes, gifting, letters' },
      { label: 'Ink Behavior', value: 'Low-smudge, quick-drying' },
      { label: 'Country of Origin', value: 'India' },
    ],
    fallbackGallery: [catPens, heroStationery],
  },
  'art-craft': {
    variants: [
      { id: 'studio-classic', label: 'Classic Palette', swatch: '#243D75' },
      { id: 'pastel-calm', label: 'Pastel Edit', swatch: '#45A58C' },
      { id: 'warm-earth', label: 'Warm Amber', swatch: '#F5A623' },
    ],
    variantLabel: 'Color Edition',
    highlights: [
      'Richly pigmented blends layer smoothly for vibrant washes and soft tonal gradients',
      'Non-toxic, classroom-safe formulation suited for hobbyists, students, and illustrators',
      'Portable compact layout keeps brushes and colors organized on your desk or outdoors',
      'Curated shades coordinate naturally with textured cotton sketchbooks and journals',
    ],
    inTheBox: ['Complete art set as pictured', 'Reusable storage tin / sleeve', 'Quick blending guide card'],
    specs: [
      { label: 'Grade', value: 'Student & studio craft quality' },
      { label: 'Safety', value: 'Non-toxic, acid-free pigments' },
      { label: 'Ideal For', value: 'Sketching, lettering, journaling, crafts' },
      { label: 'Recommended Paper', value: '180–300 GSM cold-pressed paper' },
      { label: 'Country of Origin', value: 'India' },
    ],
    fallbackGallery: [catArtCraft, prodSketchbook],
  },
  'school-essentials': {
    variants: [
      { id: 'term-blue', label: 'Royal Blue', swatch: '#243D75' },
      { id: 'mint-cream', label: 'Mint & Cream', swatch: '#45A58C' },
      { id: 'sunny-amber', label: 'Amber Accent', swatch: '#F5A623' },
    ],
    variantLabel: 'Set Theme',
    highlights: [
      'Matched classroom essentials save time when preparing for a brand-new school term',
      'Sturdy everyday construction stands up to backpacks, desks, and daily commutes',
      'Thoughtfully balanced colors make organizing subjects and revision notes effortless',
      'Great value bundle compared to purchasing each stationery piece individually',
    ],
    inTheBox: ['Complete essentials kit as pictured', 'Neatly bundled kraft packaging', 'Subject label sticker sheet'],
    specs: [
      { label: 'Recommended Age', value: 'Students, college & home study' },
      { label: 'Durability', value: 'Heavyweight everyday materials' },
      { label: 'Ideal For', value: 'School prep, exam revision, gifting' },
      { label: 'Packaging', value: 'Plastic-minimal gift-ready wrap' },
      { label: 'Country of Origin', value: 'India' },
    ],
    fallbackGallery: [catSchool, promoBundle],
  },
}

const SPECIFIC_DETAILS = {
  'royal-linen-a5-notebook': {
    overview:
      'Designed as your quiet everyday companion for morning pages, lecture notes, and big project sketches. The Royal Linen A5 Hardcover Notebook pairs a tactile woven bookcloth cover with 192 pages of velvety 100 GSM ivory paper that opens completely flat on any desk.',
    gallery: [prodRoyalNotebook, heroStationery, catNotebooks],
    specs: [
      { label: 'Size', value: 'A5 (14.8 × 21 cm)' },
      { label: 'Page Count', value: '192 ruled pages' },
      { label: 'Paper Weight', value: '100 GSM acid-free ivory' },
      { label: 'Cover Material', value: 'Woven royal linen hardcover' },
      { label: 'Extras', value: 'Golden ribbon marker & elastic band' },
    ],
  },
  'brass-classic-fountain-pen': {
    overview:
      'Crafted for writers who appreciate tactile weight and timeless elegance. The Heritage Brushed Brass Fountain Pen balances smoothly in the hand and develops a subtle personal patina over years of journaling, letter writing, and signatures. Arrives paired with a glass bottle of rich royal blue ink.',
    gallery: [prodFountainPen, catPens, heroStationery],
    specs: [
      { label: 'Barrel Material', value: 'Solid brushed brass' },
      { label: 'Nib Finish', value: 'Polished gold-tone medium/fine' },
      { label: 'Included Ink', value: '30 ml glass bottle (Royal Blue)' },
      { label: 'Filling System', value: 'Converter & standard cartridge ready' },
      { label: 'Presentation', value: 'Gift-ready cushioned sleeve' },
    ],
  },
  'atelier-watercolor-tin-16': {
    overview:
      'Whether you are painting quick travel postcards or layering botanical illustrations at home, the Atelier 16-Pan Watercolor Tin packs vibrant, smooth-wetting pigments into a slim metal palette with built-in mixing wells and two balanced wooden round brushes.',
    gallery: [prodWatercolorSet, catArtCraft, prodSketchbook],
    specs: [
      { label: 'Number of Pans', value: '16 curated artist shades' },
      { label: 'Palette Material', value: 'Enamel metal tin with mixing lid' },
      { label: 'Included Brushes', value: '2 fine wooden round brushes' },
      { label: 'Pigment Finish', value: 'Transparent, smooth layering' },
      { label: 'Ideal Surface', value: 'Cold-pressed cotton paper' },
    ],
  },
  'smoothflow-gel-pen-set': {
    overview:
      'Built for effortless everyday speed without ink skips or messy smears. This curated writing set pairs matte royal blue gel pens with a crisp amber mechanical drafting pencil—giving students and desk professionals a clean, coordinated toolkit.',
    gallery: [prodGelPens, catPens, prodFountainPen],
  },
  'pastel-brush-markers': {
    overview:
      'Soft, eye-friendly hues for highlighting key concepts, hand-lettering weekly spreads, and color-coding study notes. CalmTone Pastel Brush Markers glide gently over printed textbook pages without harsh glare or heavy bleed-through.',
    gallery: [prodBrushMarkers, catArtCraft, prodSpiralBundle],
  },
  'spiral-study-bundle': {
    overview:
      'Ready straight out of the parcel for your next semester. Twin wire-bound royal blue notebooks lie completely flat for comfortable note-taking while the coordinating pastel orange and mint highlighters make exam revision calm and structured.',
    gallery: [prodSpiralBundle, promoBundle, catSchool],
  },
  'textured-cotton-sketchbook': {
    overview:
      'Cold-pressed 200 GSM cotton sheets with natural tooth hold ink washes, watercolor blooms, pencil shading, and fine liner details cleanly without buckling. Compact enough for a tote bag yet sturdy enough for studio work.',
    gallery: [prodSketchbook, catArtCraft, prodWatercolorSet],
  },
  'sage-ceramic-pencil-caddy': {
    overview:
      'Anchor your desk with calm minimalism. Our matte sage-green stoneware pen cup keeps favorite pencils, brushes, and rulers within easy reach—and arrives filled with smooth HB cedar graphite pencils sharpened and ready to sketch.',
    gallery: [prodDeskCaddy, heroStationery, prodRoyalNotebook],
  },
  'term-ready-mega-bundle': {
    overview:
      'Our most comprehensive Back to School kit at 30% savings. Includes twin royal blue spiral notebooks, pastel highlighters, colored pencils in a desk cup, polished brass scissors, three pastel sticky note pads, and a heavyweight reusable cotton canvas tote.',
    gallery: [promoBundle, prodSpiralBundle, prodStudyTote, catSchool],
  },
  'campus-canvas-tote-kit': {
    overview:
      'Carry notebooks, sketchbooks, and daily supplies in style. This study kit combines a durable natural cotton tote with vibrant colored pencils and calm pastel sticky notes for lecture halls, libraries, and weekend sketching.',
    gallery: [prodStudyTote, promoBundle, catSchool],
  },
}

const DEFAULT_FALLBACK_IMAGES = [heroStationery, catNotebooks, catPens]

export function getProductDetails(product) {
  const categoryDefaults =
    CATEGORY_DEFAULTS[product.categorySlug] || CATEGORY_DEFAULTS['school-essentials']
  const specific = SPECIFIC_DETAILS[product.id] || {}

  const rawGallery = specific.gallery || [
    product.image,
    ...(categoryDefaults.fallbackGallery || DEFAULT_FALLBACK_IMAGES),
  ]
  // Deduplicate gallery URLs cleanly while keeping product.image first
  const gallery = [product.image, ...rawGallery].filter(
    (img, idx, arr) => img && arr.indexOf(img) === idx
  )

  const matchedReviews = REVIEWS.filter(
    (rev) => rev.product.toLowerCase() === product.name.toLowerCase()
  )
  const otherReviews = REVIEWS.filter(
    (rev) => rev.product.toLowerCase() !== product.name.toLowerCase()
  )
  const reviews = [...matchedReviews, ...otherReviews].slice(0, 3)

  return {
    overview:
      specific.overview ||
      `${product.shortDescription} Carefully selected by Krishna Stationery for dependable everyday performance, clean tactile design, and long-lasting value for students, teachers, and creative minds.`,
    highlights: specific.highlights || categoryDefaults.highlights,
    inTheBox: specific.inTheBox || categoryDefaults.inTheBox,
    specs: specific.specs || categoryDefaults.specs,
    variantLabel: specific.variantLabel || categoryDefaults.variantLabel,
    variants: specific.variants || categoryDefaults.variants,
    gallery,
    reviews,
    sku: `KS-${product.categorySlug.slice(0, 3).toUpperCase()}-${product.id
      .slice(0, 4)
      .toUpperCase()}`,
  }
}
