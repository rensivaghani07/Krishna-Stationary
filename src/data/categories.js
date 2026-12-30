import catArtCraft from '../assets/cat-art-craft.jpg'
import catNotebooks from '../assets/cat-notebooks.jpg'
import catPens from '../assets/cat-pens.jpg'
import catSchool from '../assets/cat-school.jpg'

export const CATEGORIES = [
  {
    id: 'notebooks-diaries',
    title: 'Notebooks & Diaries',
    slug: 'notebooks-diaries',
    description: 'Hardcover journals, ruled notebooks & planners',
    longDescription:
      'Smooth 100–200 GSM acid-free papers bound to lie flat—whether for daily reflections, class lectures, or watercolor sketching.',
    itemCount: 42,
    image: catNotebooks,
    accent: '#243D75',
    icon: 'BookOpen',
    tags: ['Hardcover', 'Cotton Sketchbooks', 'Diary Sets'],
  },
  {
    id: 'pens-pencils',
    title: 'Pens & Pencils',
    slug: 'pens-pencils',
    description: 'Gel pens, fountain pens & graphite pencils',
    longDescription:
      'Balanced brass fountain pens, quick-drying matte gel pens, and cedar graphite pencils crafted for effortless everyday flow.',
    itemCount: 58,
    image: catPens,
    accent: '#F5A623',
    icon: 'PenTool',
    tags: ['Fountain Pens', 'Gel Sets', 'Drafting Pencils'],
  },
  {
    id: 'art-craft',
    title: 'Art & Craft',
    slug: 'art-craft',
    description: 'Watercolors, sketchbooks, brushes & washi tapes',
    longDescription:
      'Richly pigmented travel watercolors, soft pastel brush markers, natural round brushes, and decorative tapes for creative desks.',
    itemCount: 36,
    image: catArtCraft,
    accent: '#45A58C',
    icon: 'Palette',
    tags: ['Watercolors', 'Pastel Markers', 'Washi Tapes'],
  },
  {
    id: 'school-essentials',
    title: 'School Essentials',
    slug: 'school-essentials',
    description: 'Spiral notebooks, highlighters, notes & study kits',
    longDescription:
      'Coordinated semester kits pairing wire-bound notebooks, calm highlighters, sticky notes, stoneware desk cups, and canvas totes.',
    itemCount: 49,
    image: catSchool,
    accent: '#243D75',
    icon: 'Backpack',
    tags: ['Study Bundles', 'Desk Cups', 'Canvas Totes'],
  },
]

export const SHOP_BY_NEED = [
  {
    id: 'students',
    title: 'School & Term Prep',
    description: 'Spiral notebooks, highlighters, and complete classroom value kits.',
    cta: 'Shop School Kits',
    to: '/shop?category=school-essentials',
    icon: 'GraduationCap',
    tone: 'royal',
  },
  {
    id: 'writers',
    title: 'Journaling & Focus',
    description: 'Lay-flat linen journals paired with smooth-flowing gel and fountain pens.',
    cta: 'Explore Notebooks',
    to: '/shop?category=notebooks-diaries',
    icon: 'Feather',
    tone: 'orange',
  },
  {
    id: 'creators',
    title: 'Art & Illustration',
    description: 'Pigmented watercolors, cotton paper sketchbooks, and pastel markers.',
    cta: 'View Art Supplies',
    to: '/shop?category=art-craft',
    icon: 'Brush',
    tone: 'green',
  },
  {
    id: 'gifting',
    title: 'Thoughtful Gifting',
    description: 'Solid brass pen kits, multi-tone diary packs, and curated studio bundles.',
    cta: 'Find Gift Picks',
    to: '/shop?search=kit',
    icon: 'Gift',
    tone: 'royal',
  },
]
