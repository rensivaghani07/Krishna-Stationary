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
    itemCount: 42,
    image: catNotebooks,
    accent: '#243D75',
  },
  {
    id: 'pens-pencils',
    title: 'Pens & Pencils',
    slug: 'pens-pencils',
    description: 'Gel pens, fountain pens & graphite pencils',
    itemCount: 58,
    image: catPens,
    accent: '#F5A623',
  },
  {
    id: 'art-craft',
    title: 'Art & Craft',
    slug: 'art-craft',
    description: 'Watercolors, sketchbooks, brushes & washi tapes',
    itemCount: 36,
    image: catArtCraft,
    accent: '#45A58C',
  },
  {
    id: 'school-essentials',
    title: 'School Essentials',
    slug: 'school-essentials',
    description: 'Spiral notebooks, highlighters, notes & study kits',
    itemCount: 49,
    image: catSchool,
    accent: '#243D75',
  },
]
