import { createFileRoute } from '@tanstack/react-router'
import LandingNav from '../components/layout/LandingNav'
import LandingFooter from '../components/layout/LandingFooter'
import { serializeJsonLd } from '../utils/solverSchema'

export const Route = createFileRoute('/terms-of-service')({
  head: () => ({
    meta: [
      { title: 'Terms of Service & Use Disclaimers | TheCalcPro' },
      { name: 'description', content: 'Terms of Service and educational use disclaimers for TheCalcPro online math and engineering calculators.' },
      { property: 'og:title', content: 'Terms of Service & Use Disclaimers | TheCalcPro' },
      { property: 'og:description', content: 'Terms of Service and educational use disclaimers for TheCalcPro online math and engineering calculators.' },
      { name: 'twitter:title', content: 'Terms of Service & Use Disclaimers | TheCalcPro' },
      { name: 'twitter:description', content: 'Terms of Service and educational use disclaimers for TheCalcPro online math and engineering calculators.' },
      { property: 'og:url', content: 'https://thecalcpro.com/terms-of-service' },
      { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
    ],
  }),
  component: TermsOfServicePage,
})

function TermsOfServicePage() {
  const termsSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://thecalcpro.com/terms-of-service#webpage',
        url: 'https://thecalcpro.com/terms-of-service',
        name: 'Terms of Service & Use Disclaimers | TheCalcPro',
        description: 'Terms of Service and educational use disclaimers for TheCalcPro online math and engineering calculators.',
        dateModified: '2026-12-01',
        isPartOf: { '@id': 'https://thecalcpro.com/#website' },
        publisher: { '@id': 'https://thecalcpro.com/#organization' },
        breadcrumb: { '@id': 'https://thecalcpro.com/terms-of-service#breadcrumb' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://thecalcpro.com/terms-of-service#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thecalcpro.com' },
          { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: 'https://thecalcpro.com/terms-of-service' },
        ],
      },
    ],
  }

  return (
    <div className="landing-page" style={{ background: 'var(--bg-page)', color: 'var(--text-primary)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(termsSchema) }} />
      <LandingNav />
      <main className="max-w-4xl mx-auto px-6 py-24 sm:py-32">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-8">Terms of Service</h1>
        <div className="space-y-8 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <p>Last updated: <time dateTime="2026-12-01">December 1, 2026</time></p>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>1. Acceptance of Terms</h2>
            <p>
              By accessing and using TheCalcPro (https://thecalcpro.com), including any of its interactive calculators, symbolic solvers, graphing utilities, embeddable widgets, or educational guides, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please discontinue use of the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-red-500">2. Educational Purpose &amp; Professional Disclaimers</h2>
            <p className="font-bold">ALL CALCULATORS, SOLVERS, AND GUIDES ON THECALCPRO ARE PROVIDED STRICTLY FOR EDUCATIONAL AND INFORMATIONAL PURPOSES &ldquo;AS IS&rdquo; WITHOUT WARRANTY OF ANY KIND.</p>
            <p className="mt-4">
              While we test our mathematical, statistical, financial (FIRE, Cash-on-Cash Return, interest), health (BMR, TDEE, sleep cycle), and engineering (NEC Article 220 electrical load, solar PV sizing, concrete volume) formulas carefully, floating-point arithmetic, simplified modeling assumptions, and regional building or tax codes can produce differences from real-world requirements.
            </p>
            <p className="mt-4">
              Nothing on TheCalcPro constitutes licensed structural engineering, electrical contracting, medical/nutritional advice, tax advice, or fiduciary investment advice. Always verify critical calculations independently with a licensed engineer, electrician, physician, or certified financial professional before acting on results. Under no circumstances shall TheCalcPro or its contributors be liable for any direct, indirect, incidental, or consequential damages arising from reliance on any calculation output.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>3. Permitted Classroom, Personal &amp; Embed Use</h2>
            <p>
              Students, teachers, researchers, and professionals may freely use TheCalcPro, share deep-linked problem URLs, and embed official calculator widgets on educational or informational pages with attribution preserved. Automated scraping designed to overload edge infrastructure or misrepresenting TheCalcPro&apos;s proprietary UI as your own commercial product is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>4. Intellectual Property</h2>
            <p>
              TheCalcPro name, branding, custom interface design, original tutorials, and software code remain the intellectual property of TheCalcPro and its licensors. Dungeons &amp; Dragons 5e mechanics referenced in our tabletop utility follow publicly documented SRD 5.1 rules; all third-party trademarks belong to their respective owners.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>5. Modifications &amp; Service Availability</h2>
            <p>
              We reserve the right to update formulas, add or retire tools, or revise these Terms of Service at any time without prior notice. Continued use of the platform after changes are posted constitutes acceptance of the revised terms.
            </p>
          </section>
        </div>
      </main>
      <LandingFooter />
    </div>
  )
}
