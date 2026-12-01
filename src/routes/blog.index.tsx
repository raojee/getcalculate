import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { BookOpen, ArrowRight, Clock, Tag } from 'lucide-react'
import { blogPosts, type BlogPost } from '../config/blogData'
import GlassCard from '../components/ui/GlassCard'

export const Route = createFileRoute('/blog/')({
  head: () => ({
    meta: [
      { title: 'TheCalcPro Blog — Math, Calculus, Gaming & Finance Guides' },
      {
        name: 'description',
        content:
          'Step-by-step math tutorials, D&D 5e HP guides, calculus & algebra walkthroughs, statistics formulas, and updates on TheCalcPro’s free online calculators.',
      },
      { property: 'og:title', content: 'TheCalcPro Blog — Guides & Calculator Tutorials' },
      {
        property: 'og:description',
        content: 'Guides for Calculus, Algebra, Statistics, D&D 5e HP, FIRE, Sleep, and Engineering calculators.',
      },
      { property: 'og:url', content: 'https://thecalcpro.com/blog' },
      { name: 'robots', content: 'index, follow' },
    ],
  }),
  component: BlogIndexPage,
})

const CATEGORIES: Array<'All' | BlogPost['category']> = [
  'All',
  'Updates',
  'Gaming & Utility',
  'Calculus',
  'Algebra',
  'Statistics',
  'Everyday Math',
]

function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogPost['category']>('All')

  const filteredPosts =
    selectedCategory === 'All'
      ? blogPosts
      : blogPosts.filter(p => p.category === selectedCategory)

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 sm:py-16 animate-fade-in">
      {/* Header */}
      <div className="mb-12 space-y-4">
        <div className="flex items-center gap-2 text-[10px] font-semibold tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>
          <Link to="/" className="hover:text-amber transition-colors">Home</Link>
          <span className="opacity-35">&gt;</span>
          <span className="text-amber">Blog</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber/10 text-amber text-[10px] font-black uppercase tracking-widest border border-amber/20">
          <BookOpen size={12} /> Guides &amp; Tutorials
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight" style={{ color: 'var(--text-primary)' }}>
          TheCalcPro <span className="text-amber">Blog</span>
        </h1>
        <p className="text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Formula breakdowns, step-by-step math walkthroughs, and guides for our newest calculators.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
              selectedCategory === cat
                ? 'bg-amber/15 text-amber border-amber/30'
                : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
            style={{ background: selectedCategory === cat ? undefined : 'var(--bg-surface)' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPosts.map(post => (
          <GlassCard key={post.slug} className="p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-amber/30 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3 py-1 rounded-full bg-amber/10 text-amber text-[10px] font-black uppercase tracking-widest border border-amber/20">
                  {post.category}
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                  <Clock size={12} /> {post.readTime}
                </span>
              </div>

              <Link to="/blog/$slug" params={{ slug: post.slug }} className="block group">
                <h2 className="text-xl font-black tracking-tight leading-snug group-hover:text-amber transition-colors" style={{ color: 'var(--text-primary)' }}>
                  {post.title}
                </h2>
              </Link>

              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {post.excerpt}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {post.tags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold border"
                    style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
                  >
                    <Tag size={10} className="text-amber" /> {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t flex items-center justify-between gap-4" style={{ borderColor: 'var(--border)' }}>
              <span className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                {post.publishedAt}
              </span>
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber hover:underline"
              >
                Read Guide <ArrowRight size={14} />
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
