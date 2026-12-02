import { createFileRoute, Link } from '@tanstack/react-router'
import { Zap, Shield, Heart, Globe, BookOpen, Users, Star, CheckCircle } from 'lucide-react'
import { serializeJsonLd } from '../utils/solverSchema'

export const Route = createFileRoute('/about')({
  head: () => ({
    meta: [
      { title: 'About TheCalcPro — Our Mission & Team' },
      { name: 'description', content: 'Learn about TheCalcPro (Calc Solver Pro) — the free, 100% client-side math and engineering platform built for students, teachers, and engineers worldwide.' },
      { property: 'og:title', content: 'About TheCalcPro — Free Client-Side Math Platform' },
      { property: 'og:description', content: 'Learn about TheCalcPro (Calc Solver Pro) — the free, 100% client-side math and engineering platform built for students, teachers, and engineers worldwide.' },
      { name: 'twitter:title', content: 'About TheCalcPro — Free Client-Side Math Platform' },
      { name: 'twitter:description', content: 'Learn about TheCalcPro (Calc Solver Pro) — the free, 100% client-side math and engineering platform built for students, teachers, and engineers worldwide.' },
      { property: 'og:url', content: 'https://thecalcpro.com/about' },
      { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
    ],
  }),
  component: AboutPage,
})

const STATS = [
  { value: '60+', label: 'Math & Eng Tools' },
  { value: '100%', label: 'Free Forever' },
  { value: '0', label: 'Data Collected' },
  { value: '∞', label: 'Calculations' },
]

const VALUES = [
  {
    icon: Shield,
    title: 'Privacy First',
    desc: 'All calculations happen right in your browser. We never store your equations, results, or personal data on any server.',
  },
  {
    icon: Zap,
    title: 'Speed & Accuracy',
    desc: 'Every tool is optimized for instant, mathematically rigorous results — no waiting, no server round-trips, and transparent formulas.',
  },
  {
    icon: Heart,
    title: 'Built for Learners & Pros',
    desc: 'Whether you are a high school student checking algebra homework or an engineer verifying formulas, TheCalcPro stays clean and intuitive.',
  },
  {
    icon: Globe,
    title: 'Always Free',
    desc: 'We believe educational tools should be accessible to everyone. TheCalcPro is free forever with no paywalls on step-by-step derivations.',
  },
]

const TOOLS_HIGHLIGHT = [
  { label: 'Quadratic Equation Solver', to: '/solvers/quadratic-equation-solver' },
  { label: 'Scientific Calculator', to: '/scientific' },
  { label: 'Graph Plotter', to: '/grapher' },
  { label: 'Standard Deviation Calculator', to: '/solvers/standard-deviation-calculator' },
  { label: 'Derivative Calculator', to: '/solvers/derivative-calculator' },
  { label: 'Geometry Solver', to: '/geometry' },
  { label: 'Matrix Calculator', to: '/matrix' },
  { label: 'Probability Calculator', to: '/probability' },
  { label: 'Unit Converter', to: '/converter' },
  { label: 'Trigonometry Solver', to: '/trigonometry' },
]

export default AboutPage

function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': 'https://thecalcpro.com/about#webpage',
        url: 'https://thecalcpro.com/about',
        name: 'About TheCalcPro — Free Online Math & Calc Solver Pro Platform',
        description: 'Learn about TheCalcPro, a free 100% client-side math and engineering platform with 60+ interactive calculators and step-by-step solvers.',
        dateModified: '2026-12-01',
        isPartOf: { '@id': 'https://thecalcpro.com/#website' },
        about: { '@id': 'https://thecalcpro.com/#organization' },
        publisher: { '@id': 'https://thecalcpro.com/#organization' },
        breadcrumb: { '@id': 'https://thecalcpro.com/about#breadcrumb' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://thecalcpro.com/about#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thecalcpro.com' },
          { '@type': 'ListItem', position: 2, name: 'About', item: 'https://thecalcpro.com/about' },
        ],
      },
    ],
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 animate-fade-in">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutSchema) }}
      />

      {/* Hero */}
      <div className="text-center mb-20">
        <span className="inline-block px-4 py-1 rounded-full bg-amber/10 text-amber text-[10px] font-black uppercase tracking-widest border border-amber/20 mb-6">
          Our Story
        </span>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6" style={{ color: 'var(--text-primary)' }}>
          About <span style={{ color: 'var(--amber)' }}>TheCalcPro</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          A world-class, free math platform built on a simple belief: powerful educational and engineering tools should be accessible to everyone — not locked behind subscriptions.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20">
        {STATS.map(stat => (
          <div key={stat.label} className="text-center py-6 px-4 rounded-2xl" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
            <div className="text-3xl font-black mb-1" style={{ color: 'var(--amber)' }}>{stat.value}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Mission */}
      <section className="mb-16 p-8 rounded-3xl" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3 mb-4">
          <BookOpen size={22} style={{ color: 'var(--amber)' }} />
          <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Our Mission</h2>
        </div>
        <p className="leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
          TheCalcPro was created with a clear goal: to make advanced mathematical and engineering solvers accessible to everyone for free.
          Our platform provides interactive calculators, symbolic equation solvers, and 2D function graphers that show students the exact <em>step-by-step derivation</em> behind every answer — not just a black-box number.
        </p>
        <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Every tool on TheCalcPro runs 100% locally inside your web browser. There are no backend servers logging your equations, no sign-ups required, and zero latency even on mobile connections or offline Progressive Web App (PWA) sessions.
        </p>
      </section>

      {/* Verification Methodology (E-E-A-T) */}
      <section className="mb-16 p-8 rounded-3xl" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
        <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Mathematical &amp; Engineering Verification Standards</h2>
        <p className="leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
          Accuracy comes first. Each calculator on TheCalcPro is built against standard academic references and industry handbooks — including symbolic AST parsing via mathjs for derivatives and algebra, Bessel-corrected formulas for sample statistics, NEC Article 220 demand factors for electrical load sizing, Mifflin-St Jeor equations for metabolic energy expenditure, and official 5th Edition SRD mechanics for tabletop utilities.
        </p>
        <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Every solver page publishes its governing mathematical formula alongside LaTeX-rendered steps, boundary conditions (such as singular matrices, negative discriminants, or zero denominators), and worked examples so students, educators, and professionals can independently audit every calculation.
        </p>
      </section>

      {/* Core Values */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-8 text-center" style={{ color: 'var(--text-primary)' }}>What We Stand For</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {VALUES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-2xl flex gap-4" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,157,46,0.1)' }}>
                <Icon size={20} style={{ color: 'var(--amber)' }} />
              </div>
              <div>
                <h3 className="text-base font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: 'var(--text-primary)' }}>Explore Popular Solvers</h2>
        <div className="flex flex-wrap gap-2 justify-center">
          {TOOLS_HIGHLIGHT.map(tool => (
            <Link key={tool.label} to={tool.to} className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium hover:border-amber/40 transition-colors" style={{ background: 'var(--bg-surface-2)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
              <CheckCircle size={12} style={{ color: 'var(--amber)' }} />
              {tool.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Trust signals */}
      <section className="mb-16 p-8 rounded-3xl text-center" style={{ background: 'linear-gradient(135deg, rgba(255,157,46,0.06), rgba(255,107,46,0.02))', border: '1px solid rgba(255,157,46,0.15)' }}>
        <Star size={28} className="mx-auto mb-4" style={{ color: 'var(--amber)' }} />
        <h2 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Trusted by Students &amp; Professionals</h2>
        <p className="text-sm max-w-lg mx-auto leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
          TheCalcPro is used daily by students preparing for AP and university exams, engineers cross-checking formulas, and educators creating interactive classroom examples — without accounts or fees.
        </p>
        <div className="flex items-center justify-center gap-2 text-xs font-bold" style={{ color: 'var(--amber)' }}>
          <Users size={14} />
          <span>Join thousands of learners solving math faster</span>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="text-center">
        <h2 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Get in Touch</h2>
        <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
          Have a question, new calculator suggestion, or formula correction? We read every message.
        </p>
        <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-sm transition-all hover:scale-105" style={{ background: 'var(--amber)', color: '#000' }}>
          Contact Us →
        </Link>
      </section>
    </div>
  )
}
