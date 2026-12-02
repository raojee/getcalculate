import { createFileRoute } from '@tanstack/react-router'
import LandingNav from '../components/layout/LandingNav'
import LandingFooter from '../components/layout/LandingFooter'
import { serializeJsonLd } from '../utils/solverSchema'

export const Route = createFileRoute('/privacy-policy')({
  head: () => ({
    meta: [
      { title: 'Privacy Policy — Client-Side Math Privacy | TheCalcPro' },
      { name: 'description', content: 'Privacy Policy for TheCalcPro — 100% client-side calculation processing with zero personal equation data stored.' },
      { property: 'og:title', content: 'Privacy Policy — Client-Side Math Privacy | TheCalcPro' },
      { property: 'og:description', content: 'Privacy Policy for TheCalcPro — 100% client-side calculation processing with zero personal equation data stored.' },
      { name: 'twitter:title', content: 'Privacy Policy — Client-Side Math Privacy | TheCalcPro' },
      { name: 'twitter:description', content: 'Privacy Policy for TheCalcPro — 100% client-side calculation processing with zero personal equation data stored.' },
      { property: 'og:url', content: 'https://thecalcpro.com/privacy-policy' },
      { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
    ],
  }),
  component: PrivacyPolicyPage,
})

function PrivacyPolicyPage() {
  const privacySchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://thecalcpro.com/privacy-policy#webpage',
        url: 'https://thecalcpro.com/privacy-policy',
        name: 'Privacy Policy — Client-Side Math Privacy | TheCalcPro',
        description: 'Privacy Policy for TheCalcPro — 100% client-side calculation processing with zero personal equation data stored.',
        dateModified: '2026-12-01',
        isPartOf: { '@id': 'https://thecalcpro.com/#website' },
        publisher: { '@id': 'https://thecalcpro.com/#organization' },
        breadcrumb: { '@id': 'https://thecalcpro.com/privacy-policy#breadcrumb' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://thecalcpro.com/privacy-policy#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thecalcpro.com' },
          { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://thecalcpro.com/privacy-policy' },
        ],
      },
    ],
  }

  return (
    <div className="landing-page" style={{ background: 'var(--bg-page)', color: 'var(--text-primary)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(privacySchema) }} />
      <LandingNav />
      <main className="max-w-4xl mx-auto px-6 py-24 sm:py-32">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-8">Privacy Policy</h1>
        <div className="space-y-8 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <p>Last updated: <time dateTime="2026-12-01">December 1, 2026</time></p>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>1. 100% Client-Side Calculation Architecture</h2>
            <p>
              TheCalcPro is engineered as a privacy-first, client-side mathematical platform. Every arithmetic expression, symbolic equation, calculus integral, statistical dataset, financial projection, and health metric you enter is evaluated exclusively inside your device&apos;s web browser memory using JavaScript. We do not transmit, log, store, or sell your calculation inputs or results on any remote database.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>2. Local Browser Storage &amp; Shareable URLs</h2>
            <p>
              To preserve your UI theme preference (such as dark or light mode) and in-session calculation history tape, TheCalcPro uses standard browser <code>localStorage</code> and memory state that remain solely on your device. Clearing your browser site data erases these preferences immediately. When you choose to click &ldquo;Share Result,&rdquo; the expression is encoded into the URL query string (<code>?query=</code>) so only people with whom you share the link can view that input.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>3. Voluntary Contact Form Submissions</h2>
            <p>
              If you submit an inquiry via our Contact page, we receive the name, email address, and message content you voluntarily provide solely to respond to your support question, bug report, or calculator request. We never share or rent contact emails to third-party marketers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>4. Third-Party Advertising &amp; Cookies</h2>
            <p>
              To keep all 60+ calculators free without subscriptions, we may work with third-party advertising networks, including Google AdSense, to display advertisements. These partners may use cookies or web beacons to serve ads based on prior visits to this or other websites.
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Google&apos;s use of advertising cookies enables Google and its partners to serve relevant ads based on visits across the web.</li>
              <li>You may opt out of personalized advertising at any time by visiting <a href="https://myadcenter.google.com/" className="text-amber hover:underline" target="_blank" rel="noopener noreferrer">Google My Ad Center</a> or configuring cookie controls in your browser.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>5. Aggregated Traffic Analytics</h2>
            <p>
              We use standard web analytics tools (such as Google Analytics and Ahrefs Web Analytics) to understand aggregate page views, device categories, and core web vitals performance so we can prioritize new mathematical tools and speed improvements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>6. Policy Updates &amp; Contact</h2>
            <p>
              We may revise this Privacy Policy periodically as new platform features launch. Updates take effect when posted on this page with an updated revision date. For privacy questions, contact us at <a href="mailto:support@thecalcpro.com" className="text-amber hover:underline">support@thecalcpro.com</a>.
            </p>
          </section>
        </div>
      </main>
      <LandingFooter />
    </div>
  )
}
