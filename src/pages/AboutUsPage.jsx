import { motion } from 'framer-motion'
import {
  ArrowRight,
  ChevronRight,
  HeartHandshake,
  Leaf,
  Mail,
  ShieldCheck,
  ReceiptText,
  Tag,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import catArtCraft from '../assets/cat-art-craft.jpg'
import catNotebooks from '../assets/cat-notebooks.jpg'
import catPens from '../assets/cat-pens.jpg'
import heroStationery from '../assets/hero-stationery.jpg'
import { Button } from '../components/common/Button'
import { SectionHeading } from '../components/common/SectionHeading'
import { SITE_INFO } from '../data/siteData'

const STATS = [
  { value: '4,800+', label: 'Happy Students & Creators' },
  { value: '180+', label: 'Curated Desk Essentials' },
  { value: '4.9 / 5', label: 'Average Customer Rating' },
  { value: '100%', label: 'Quality-Checked Supplies' },
]

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Thoughtful Curation',
    description:
      'Every notebook weight, pen nib, and watercolor pan is chosen for smooth performance—never filler stock.',
    tone: 'bg-royal text-cream',
  },
  {
    icon: Tag,
    title: 'Honest Student Pricing',
    description:
      'Premium desk tools should stay accessible. We keep prices transparent and offer seasonal study bundles.',
    tone: 'bg-orange text-ink',
  },
  {
    icon: Leaf,
    title: 'Plastic-Minimal Packing',
    description:
      'Orders ship tucked neatly in recyclable kraft paper wraps designed to guard edges, covers, and nibs.',
    tone: 'bg-green text-white',
  },
  {
    icon: HeartHandshake,
    title: 'Friendly Guidance',
    description:
      'From picking a first fountain pen to packing an entire school list, our team helps with care.',
    tone: 'bg-royal text-cream',
  },
]

const PILLARS = [
  {
    title: 'Paper That Invites Writing',
    description: 'Archival 100–200 GSM ruled journals, cotton sketchbooks, and daily planners built to open flat.',
    image: catNotebooks,
    to: '/categories?selected=notebooks-diaries',
    linkLabel: 'Explore Notebooks',
  },
  {
    title: 'Tools With Effortless Flow',
    description: 'Balanced brass fountain pens, quick-drying matte gel sets, and cedar HB graphite pencils.',
    image: catPens,
    to: '/categories?selected=pens-pencils',
    linkLabel: 'Explore Pens',
  },
  {
    title: 'Color for Every Sketchbook',
    description: 'Travel enamel watercolor tins, pastel brush markers, round brushes, and subtle washi tapes.',
    image: catArtCraft,
    to: '/categories?selected=art-craft',
    linkLabel: 'Explore Art & Craft',
  },
]

export function AboutUsPage() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream-soft via-white to-cream/55 border-b border-line">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cream/80 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-ink-muted">
              <li>
                <Link to="/" className="hover:text-royal transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-ink-muted/60" />
              </li>
              <li className="font-semibold text-royal" aria-current="page">
                About Us
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-cream-muted text-xs font-semibold uppercase tracking-[0.14em] text-royal">
                <ReceiptText className="h-3.5 w-3.5 text-orange" />
                {SITE_INFO.tagline}
              </span>

              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-royal leading-[1.1] tracking-tight">
                Crafted for Curious Minds &amp; Calm Desks
              </h1>

              <p className="text-[15px] sm:text-base text-ink-muted leading-relaxed max-w-xl">
                Krishna Stationery started with a simple belief: good paper and a
                dependable pen make studying calmer, journaling warmer, and every
                new idea easier to begin.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button to="/shop" variant="primary" size="md">
                  Browse Collection
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/contact" variant="outline" size="md">
                  <Mail className="h-4 w-4" />
                  Get in Touch
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="rounded-[28px] overflow-hidden border border-cream-muted shadow-[0_24px_56px_-20px_rgba(36,61,117,0.22)] aspect-[4/3] bg-cream-soft">
                <img
                  src={heroStationery}
                  alt="Krishna Stationery workspace with open hardcover notebook, fountain pen, brass ruler, and cedar pencils"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-10 bg-royal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="py-2">
              <p className="font-display text-3xl sm:text-4xl font-bold text-cream tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-white/80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <SectionHeading
            eyebrow="Our Story"
            title="From a Neighborhood Counter to Your Study Desk"
            subtitle="Rooted in Surat, Gujarat, Krishna Stationery serves students, parents, educators, and hobby artists across India."
          />
          <p className="text-[15px] sm:text-base text-ink-muted leading-relaxed">
            For years, families stopped by our shelves before every school term—testing
            gel pens on scrap pads, comparing ruled notebooks, and choosing watercolors
            for weekend projects. Our online storefront brings that exact warmth,
            clarity, and honest advice straight to your screen: uncluttered layouts,
            dependable supplies, and thoughtful value packs without guesswork.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-16 sm:py-20 bg-cream-soft border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What Guides Us"
            title="Four Promises Behind Every Parcel"
            subtitle="Simple standards we hold ourselves to—whether packing a single brass pen or an entire classroom bundle."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, idx) => {
              const Icon = val.icon
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="rounded-2xl bg-white border border-line p-6 shadow-[var(--shadow-card)]"
                >
                  <span
                    className={`h-11 w-11 rounded-xl flex items-center justify-center mb-5 shadow-xs ${val.tone}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-royal">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Craft Pillars */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Curate"
            title="Essentials Made to Be Used Daily"
            subtitle="Explore the three core pillars at the heart of Krishna Stationery."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="group flex flex-col rounded-2xl border border-line bg-cream-soft/45 overflow-hidden shadow-[var(--shadow-card)]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-cream-soft">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-xl font-semibold text-royal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                    {pillar.description}
                  </p>
                  <Link
                    to={pillar.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-orange-dark transition-colors"
                  >
                    {pillar.linkLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 sm:py-16 bg-cream-soft/60 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[26px] bg-royal text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Planning a school list or bulk office order?
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Send us your requirements—our friendly team will help you match notebooks,
                pens, and value kits quickly.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button to="/contact" variant="orange" size="md">
                Contact Our Team
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/shop" variant="outlineLight" size="md">
                Shop Now
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
