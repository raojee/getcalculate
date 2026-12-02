import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Calculator, Clock, Tag } from 'lucide-react'
import { blogPosts } from '../config/blogData'
import GlassCard from '../components/ui/GlassCard'
import { serializeJsonLd } from '../utils/solverSchema'

export const Route = createFileRoute('/blog/$slug')({
  loader: ({ params }) => {
    const post = blogPosts.find(p => p.slug === params.slug)
    if (!post) throw notFound()
    return post
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.metaTitle || 'Blog'} | TheCalcPro` },
      { name: 'description', content: loaderData?.metaDescription || '' },
      { property: 'og:title', content: loaderData?.title || 'TheCalcPro Blog' },
      { property: 'og:description', content: loaderData?.metaDescription || '' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `https://thecalcpro.com/blog/${loaderData?.slug || ''}` },
      { property: 'article:published_time', content: loaderData?.publishedAt || '2026-12-01' },
      { property: 'article:modified_time', content: loaderData?.publishedAt || '2026-12-01' },
      { name: 'twitter:title', content: `${loaderData?.metaTitle || 'Blog'} | TheCalcPro` },
      { name: 'twitter:description', content: loaderData?.metaDescription || '' },
      { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
    ],
  }),
  component: BlogArticlePage,
})

function BlogArticlePage() {
  const post = Route.useLoaderData()
  const relatedPosts = blogPosts.filter(p => p.slug !== post.slug).slice(0, 3)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: post.title,
        description: post.metaDescription,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        image: 'https://thecalcpro.com/og-image.jpg',
        author: {
          '@type': 'Organization',
          '@id': 'https://thecalcpro.com/#organization',
          name: 'TheCalcPro Engineering & Math Team',
          url: 'https://thecalcpro.com/about',
        },
        publisher: {
          '@type': 'Organization',
          '@id': 'https://thecalcpro.com/#organization',
          name: 'TheCalcPro',
          logo: {
            '@type': 'ImageObject',
            url: 'https://thecalcpro.com/icons/icon-512.png',
          },
        },
        mainEntityOfPage: `https://thecalcpro.com/blog/${post.slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thecalcpro.com' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://thecalcpro.com/blog' },
          { '@type': 'ListItem', position: 3, name: post.title, item: `https://thecalcpro.com/blog/${post.slug}` },
        ],
      },
    ],
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-16 animate-fade-in">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }} />

      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[10px] font-semibold tracking-wider uppercase mb-6" style={{ color: 'var(--text-muted)' }}>
        <Link to="/" className="hover:text-amber transition-colors">Home</Link>
        <span className="opacity-35">&gt;</span>
        <Link to="/blog" className="hover:text-amber transition-colors">Blog</Link>
        <span className="opacity-35">&gt;</span>
        <span className="text-amber truncate">{post.category}</span>
      </div>

      {/* Article Header */}
      <header className="mb-10 space-y-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-amber/10 text-amber text-[10px] font-black uppercase tracking-widest border border-amber/20">
            {post.category}
          </span>
          <span className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            <Clock size={13} /> {post.readTime}
          </span>
          <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            Published {post.publishedAt}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight" style={{ color: 'var(--text-primary)' }}>
          {post.title}
        </h1>

        <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {post.excerpt}
        </p>

        <div className="flex flex-wrap gap-2">
          {post.tags.map(tag => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
            >
              <Tag size={11} className="text-amber" /> {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Featured Tool CTA Banner */}
      <GlassCard className="p-6 mb-12 border-amber/20 bg-amber/[0.03] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl glass-amber flex items-center justify-center shrink-0">
            <Calculator size={20} className="text-amber" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-amber">Interactive Tool</p>
            <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              Run calculations free in your browser — no sign-up required.
            </p>
          </div>
        </div>
        <Link
          to={post.featuredToolTo as '/'}
          className="px-5 py-2.5 rounded-xl bg-amber text-black text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 shrink-0 hover:opacity-90 transition-opacity"
        >
          {post.featuredToolLabel} <ArrowRight size={14} />
        </Link>
      </GlassCard>

      {/* Article Body */}
      <article className="space-y-10">
        {post.sections.map((sec, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="text-2xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {sec.heading}
            </h2>

            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {p}
              </p>
            ))}

            {sec.formula && (
              <div className="p-4 rounded-2xl border" style={{ background: 'var(--bg-surface)', borderColor: 'rgba(255,157,46,0.25)' }}>
                <span className="text-[10px] font-black uppercase tracking-widest text-amber block mb-1">Formula</span>
                <code className="font-mono text-sm sm:text-base font-bold text-amber">{sec.formula}</code>
              </div>
            )}

            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}

            {sec.ctaTo && sec.ctaLabel && (
              <div className="pt-1">
                <Link
                  to={sec.ctaTo as '/'}
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber hover:underline"
                >
                  {sec.ctaLabel} <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </section>
        ))}
      </article>

      {/* Back & Related Guides */}
      <div className="mt-16 pt-10 border-t space-y-8" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between">
          <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber hover:underline">
            <ArrowLeft size={14} /> Back to All Guides
          </Link>
        </div>

        <div>
          <h3 className="text-lg font-black uppercase tracking-tight mb-4" style={{ color: 'var(--text-primary)' }}>
            More Guides from TheCalcPro
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedPosts.map(rel => (
              <Link
                key={rel.slug}
                to="/blog/$slug"
                params={{ slug: rel.slug }}
                className="p-4 rounded-2xl border transition-all hover:border-amber/40 group"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-amber block mb-1">
                  {rel.category}
                </span>
                <h4 className="text-xs font-bold leading-snug group-hover:text-amber transition-colors" style={{ color: 'var(--text-primary)' }}>
                  {rel.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
