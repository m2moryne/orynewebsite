// Generates the static pages (shared head, header, footer). Edit here, then run: node scripts/build.mjs .
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { legalDocs, LEGAL_NAME, COMPANY_NO, EFFECTIVE } from './legal.mjs'

const OUT = process.argv[2] || '.'
const SITE = 'https://oryne.org'
const PAY = 'https://pay.oryne.org'
const COMPANY = 'Oryne Northbridge Network Limited'
const EMAIL = 'info@oryne.org'

const nav = [
  { href: '/what-we-do', label: 'Services', key: 'services' },
  { href: '/consulting', label: 'Consulting', key: 'consulting' },
  { href: '/ventures', label: 'Ventures', key: 'ventures' },
  { href: '/about', label: 'About', key: 'about' },
  { href: '/contact', label: 'Contact', key: 'contact' },
]

/* ---------------- Shared chrome ---------------- */
const esc = (t) => t.replace(/&(?![a-z#0-9]+;)/g, '&amp;').replace(/"/g, '&quot;')
const plain = (t) => t.replace(/&rsquo;/g, '’').replace(/&ldquo;|&rdquo;/g, '"').replace(/&amp;/g, '&').replace(/<[^>]+>/g, '')

/** Who Oryne is, on every page. Pages add their own WebPage, breadcrumb and extras. */
const ORG = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'Oryne',
  legalName: LEGAL_NAME,
  identifier: { '@type': 'PropertyValue', propertyID: 'Kenya company number', value: COMPANY_NO },
  address: { '@type': 'PostalAddress', addressCountry: 'KE' },
  foundingDate: '2026-11-09',
  founder: { '@type': 'Person', '@id': `${SITE}/about#deon-orina`, name: 'Deon Orina', jobTitle: 'Founder and CEO', image: `${SITE}/assets/img/deon-orina-founder.jpeg`, alumniOf: 'Egerton University', sameAs: ['https://www.linkedin.com/in/deonorinahq', 'https://x.com/_deongideon'] },
  alternateName: ['Oryne Northbridge', 'Oryne Northbridge Network'],
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/assets/brand/oryne-logo-512.png`, width: 512, height: 512 },
  email: EMAIL,
  description: 'Technology company providing software development, artificial intelligence solutions, digital commerce infrastructure, business automation, merchant services, payment integration and technology consultancy.',
  sameAs: ['https://x.com/oryneorg', 'https://github.com/m2moryne/Oryne'],
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: EMAIL, availableLanguage: ['English'] }],
  knowsAbout: ['Software development', 'Web development', 'Mobile app development', 'Artificial intelligence', 'AI agents', 'E-commerce', 'Business automation', 'Payment integration', 'Mobile money', 'Merchant services', 'Stellar blockchain', 'Technology consulting', 'Systems integration', 'Digital transformation'],
  subOrganization: { '@type': 'Organization', name: 'Oryne Pay', url: `${PAY}/` },
}
const WEBSITE = { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'Oryne', url: `${SITE}/`, publisher: { '@id': `${SITE}/#organization` }, inLanguage: 'en' }

const head = ({ title, description, path, crumb, schema = [] }) => {
  const url = `${SITE}${path === '/' ? '/' : path}`
  const graph = [ORG, WEBSITE, {
    '@type': 'WebPage', '@id': `${url}#webpage`, url, name: plain(title), description: plain(description),
    isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#organization` }, inLanguage: 'en',
  }]
  if (crumb) graph.push({ '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: crumb, item: url },
  ] })
  graph.push(...schema)
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${url}" />
  <meta name="robots" content="${path === '/404' ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />
  <meta name="author" content="${COMPANY}" />
  <meta name="theme-color" content="#3b2352" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Oryne" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Oryne: software, AI and payment systems" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@oryneorg" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${SITE}/og-image.png" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/css/site.css" />
  <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/^/gm, '  ')}
  </script>
</head>`
}

const CAL = 'https://cal.com/oryne-org-osepsz/30min'
// Opens the Cal.com booking pop-up (site.js); falls back to a new tab without JavaScript.
const bookBtn = (cls = 'btn-line', label = 'Book a 30-minute call') => `<a class="btn ${cls}" href="${CAL}" target="_blank" rel="noopener" data-cal>${label}</a>`

const header = (active) => `
<body class="tone-white">
  <a class="skip" href="#main">Skip to content</a>
  <header class="nav-wrap">
    <div class="nav">
      <a class="nav-logo" href="/" aria-label="Oryne, home"><img src="/assets/brand/oryne-logo.svg" alt="Oryne" width="112" height="30" /></a>
      <nav class="nav-links" aria-label="Primary">
${nav.map((l) => `        <a href="${l.href}"${l.key === active ? ' aria-current="page"' : ''}>${l.label}</a>`).join('\n')}
      </nav>
      <div class="nav-cta">${bookBtn('btn-line btn-sm', 'Book a call')}<a class="btn btn-cta btn-sm" href="/contact">Get a quote</a></div>
      <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span class="i-open">Menu</span><span class="i-close">Close</span></button>
    </div>
  </header>
  <div id="mobile-menu" class="mobile-menu tone-navy">
    <nav aria-label="Mobile">
      <ul>
        <li><a href="/"${active === 'home' ? ' aria-current="page"' : ''}>Home</a></li>
${nav.map((l) => `        <li><a href="${l.href}"${l.key === active ? ' aria-current="page"' : ''}>${l.label}</a></li>`).join('\n')}
      </ul>
    </nav>
    <div class="actions">
      <a class="btn btn-cta" href="/contact">Get a quote</a>
      ${bookBtn('btn-line', 'Book a call')}
      <a class="btn btn-line" href="mailto:${EMAIL}">${EMAIL}</a>
    </div>
  </div>
  <div class="mobile-bar" aria-label="Quick actions">
    <a class="btn btn-cta" href="/contact">Get a quote</a>
    ${bookBtn('btn-line', 'Book a call')}
  </div>
  <main id="main">`

const footer = `
  </main>
  <footer class="footer tone-white">
    <div class="container">
      <div class="footer-top">
        <div>
          <a href="/" aria-label="Oryne, home"><img src="/assets/brand/oryne-logo.svg" alt="Oryne" width="112" height="30" /></a>
          <p>Oryne is the trading name of ${COMPANY}. Software, AI, commerce and payment systems for businesses.</p>
        </div>
        <div class="footer-cols">
          <div><h2>Company</h2><ul><li><a href="/about">About</a></li><li><a href="/what-we-do">Services</a></li><li><a href="/consulting">Consulting</a></li><li><a href="/ventures">Ventures</a></li><li><a href="/contact">Contact</a></li></ul></div>
          <div><h2>Ventures</h2><ul><li><a href="${PAY}">Oryne Pay</a></li><li><a href="${PAY}/docs">Oryne Pay docs</a></li></ul></div>
          <div><h2>Open source</h2><ul><li><a href="https://github.com/m2moryne/Oryne">GitHub</a></li><li><a href="https://www.npmjs.com/org/oryne">npm</a></li><li><a href="https://pypi.org/project/oryne/">PyPI</a></li></ul></div>
          <div><h2>Connect</h2><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="https://x.com/oryneorg">X</a></li></ul></div>
        </div>
      </div>
      <div class="footer-legal">
        <p>&copy; <span data-year>2026</span> ${LEGAL_NAME}. Registered in Kenya, company no. ${COMPANY_NO}.</p>
        <ul class="legal-links">
          <li><a href="/terms-of-business">Terms of Business</a></li>
          <li><a href="/privacy">Privacy</a></li>
          <li><a href="/terms">Website Terms</a></li>
          <li><a href="/data-processing">Data Processing</a></li>
          <li><a href="/service-levels">Service Levels</a></li>
          <li><a href="/ethics">Ethics</a></li>
          <li><a href="/responsible-ai">Responsible AI</a></li>
          <li><a href="/legal">All legal</a></li>
        </ul>
      </div>
    </div>
  </footer>
  <script src="/assets/js/site.js" defer></script>
</body>
</html>
`

const sitemap = []
const page = (file, meta, active, body) => {
  if (meta.path !== '/404') sitemap.push({ path: meta.path, priority: meta.priority ?? '0.7' })
  writeFileSync(join(OUT, file), head(meta) + header(active) + body + footer)
}

/* ---------------- Content ---------------- */
const services = [
  { id: 'software', t: 'Software development',
    d: 'Websites, Android and iOS apps, APIs and dashboards.',
    long: 'From a company website to a full platform with accounts, dashboards and integrations. We design the product, write clean, tested code and stay on to maintain it after launch.',
    get: ['Websites and landing pages', 'Web applications', 'Android and iOS apps', 'APIs and backend systems', 'Admin dashboards and portals'],
    ex: ['Customer portal', 'Booking and scheduling app', 'Operations dashboard'] },
  { id: 'ai', t: 'AI solutions',
    d: 'Assistants and agents connected to your data, with limits you set.',
    long: 'We put AI to work on real tasks: answering customers, reading documents, drafting replies and acting inside your tools. Every assistant runs within limits you set and can review.',
    get: ['Customer support assistants', 'Document and data extraction', 'AI agents with approvals', 'Knowledge base integration'],
    ex: ['WhatsApp or web chat assistant', 'Invoice and receipt reader', 'Lead qualification'] },
  { id: 'commerce', t: 'E-commerce',
    d: 'Online stores, marketplaces and checkouts that stay in sync.',
    long: 'We build the infrastructure behind selling online: catalogues, carts, checkouts, order management and the links to delivery, stock and accounting.',
    get: ['Online stores and marketplaces', 'Checkout and order management', 'Inventory and stock sync', 'Delivery integrations'],
    ex: ['Multi-vendor marketplace', 'Store migration and redesign', 'Subscription commerce'] },
  { id: 'automation', t: 'Business automation',
    d: 'Workflows that move data between your tools automatically.',
    long: 'We find the manual, repetitive work in your business and replace it with reliable automations: reports that build themselves, records that sync, notifications that go out on time.',
    get: ['Process mapping and audit', 'Tool-to-tool integrations', 'Automated reports and alerts', 'Custom internal tools'],
    ex: ['CRM to accounting sync', 'Daily sales reports', 'Approval workflows'] },
  { id: 'payments', t: 'Payment integration',
    d: 'Card, mobile money, bank and stablecoin payments in your product.',
    long: 'We connect your product to the payment methods your customers use, handle callbacks and failures properly and make sure every transaction reconciles.',
    get: ['Payment gateway integration', 'Mobile money and bank rails', 'Stablecoin payments', 'Reconciliation and reporting'],
    ex: ['Multi-method checkout', 'Vendor and staff payouts', 'Recurring billing'] },
  { id: 'merchant', t: 'Merchant services',
    d: 'Onboarding, settlement, refunds and reporting for merchants.',
    long: 'For businesses and platforms that serve merchants: we build the onboarding, dashboards, settlement and reporting tools that make accepting payments manageable.',
    get: ['Merchant onboarding', 'Settlement and payouts', 'Refunds and disputes', 'Merchant dashboards'],
    ex: ['Merchant portal', 'Settlement reporting', 'Point-of-sale integration'] },
  { id: 'consulting', t: 'Technology consultancy',
    d: 'Independent advice on architecture, tools and what to build.',
    long: 'Before you spend on a build, we help you make the right call: which tools, which architecture, what to build and what to buy, and what it should really cost.',
    get: ['Architecture and code reviews', 'Technology selection', 'Technical roadmaps', 'Security reviews'],
    ex: ['Review of an existing system', 'Build-vs-buy decision', 'Scaling plan'] },
  { id: 'licensing', t: 'Product licensing',
    d: 'License or white-label our platforms under your brand.',
    long: 'Our own products, such as Oryne Pay, can be licensed, white-labelled or integrated for partners who want proven technology without building from scratch.',
    get: ['White-label platforms', 'Licensed software and SDKs', 'Integration support', 'Updates and support'],
    ex: ['Branded agent-wallet product', 'Payment components', 'Partner integrations'] },
]

const serviceIndex = () => `
        <ul class="index">
${services.map((s) => `          <li><a href="/what-we-do#${s.id}"><h3>${s.t}</h3><p>${s.d}</p><span class="go" aria-hidden="true">&rarr;</span></a></li>`).join('\n')}
        </ul>`

const steps = `
        <ol class="columns four">
          <li><span class="k">Step 1</span><h3>Discovery call</h3><p>A free call to understand your goals, users, budget and timeline.</p></li>
          <li><span class="k">Step 2</span><h3>Proposal and quote</h3><p>A written scope, timeline and fixed price, so you know exactly what you are paying for.</p></li>
          <li><span class="k">Step 3</span><h3>Design and build</h3><p>We work in short milestones and show you working software along the way.</p></li>
          <li><span class="k">Step 4</span><h3>Launch and support</h3><p>We deploy, hand over the code and documents, and stay on for fixes and growth.</p></li>
        </ol>`

const plans = `
        <div class="plans reveal">
          <article class="plan">
            <h3>Fixed-price project</h3>
            <p>For a clearly defined build: a website, an app, an integration or an automation.</p>
            <ul><li>Agreed scope and fixed quote</li><li>Paid in milestones</li><li>Code and documents handed over</li><li>30 days of post-launch fixes</li></ul>
            <a class="btn btn-line" href="/contact">Request a quote</a>
          </article>
          <article class="plan featured">
            <span class="tag">Most popular</span>
            <h3>Dedicated team</h3>
            <p>For ongoing product work: developers working on your roadmap every month.</p>
            <ul><li>Developers, designer and lead</li><li>Monthly plan, adjust as you grow</li><li>Weekly progress updates</li><li>Scale up or down with notice</li></ul>
            <a class="btn btn-cta" href="/contact">Talk to us</a>
          </article>
          <article class="plan">
            <h3>Support retainer</h3>
            <p>For live systems that need maintenance, updates and someone on call.</p>
            <ul><li>Monitoring and maintenance</li><li>Bug fixes and small features</li><li>Security updates</li><li>Set hours each month</li></ul>
            <a class="btn btn-line" href="/contact">Get support</a>
          </article>
        </div>`

const faqItems = [
  ['How much does a project cost?', 'It depends on scope. After a free discovery call we send a written proposal with a fixed price and milestones, so there are no surprises. We will tell you honestly what your budget can achieve.'],
  ['How long does it take?', 'Simple websites and automations take a few weeks; apps and platforms take longer. Your proposal includes a timeline with milestones, and you see working progress throughout.'],
  ['Do I own the code?', 'Yes. Once the project is paid for, the code, designs and accounts are yours. We hand everything over with documentation.'],
  ['Do you work remotely?', 'Yes. We work with clients anywhere, over email, video calls and shared project boards.'],
  ['What happens after launch?', 'Every fixed-price project includes a period of post-launch fixes. After that you can move to a support retainer, a dedicated team, or call on us when you need us.'],
  ['Can you take over an existing project?', 'Yes. We start with a short review of the code and infrastructure, tell you what we find, then propose how to stabilise and improve it.'],
]
const faq = `
        <div class="faq">
${faqItems.map(([q, a]) => `          <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
        </div>`

// Compact founder card used beside forms.
const callCard = () => `
          <div class="call-card mt-5">
            <img src="/assets/img/deon-orina-founder.jpeg" alt="Deon Orina, Founder and CEO of Oryne" width="72" height="72" loading="lazy" />
            <div>
              <h3>Prefer to talk?</h3>
              <p>Book a free 30-minute call with Deon Orina, our founder.</p>
              ${bookBtn('btn-cta btn-sm', 'Book a call')}
            </div>
          </div>`

const closing = (title) => `
    <section class="closing tone-navy" aria-labelledby="closing-title">
      <div class="container">
        <h2 id="closing-title" class="display mw-16 reveal">${title}</h2>
        <div class="reveal"><a class="mail" href="mailto:${EMAIL}">${EMAIL}</a></div>
        <div class="actions mt-5 reveal"><a class="btn btn-cta" href="/contact">Get a free quote</a>${bookBtn()}</div>
      </div>
    </section>`

const pageHero = (title, lede, actions = '') => `
    <section class="page-hero tone-white" aria-labelledby="page-title">
      <div class="container">
        <h1 id="page-title" class="display mw-16">${title}</h1>
        <div class="hero-foot">
          <p class="lede mw-prose" style="margin:0">${lede}</p>
          ${actions ? `<div class="actions">${actions}</div>` : ''}
        </div>
      </div>
    </section>`

const marquee = () => {
  const items = services.map((s) => `<span>${s.t}</span>`).join('')
  return `
    <div class="marquee" aria-hidden="true"><div class="marquee-track">${items}${items}</div></div>`
}

const catalog = {
  '@type': 'OfferCatalog', '@id': `${SITE}/#services`, name: 'Oryne services',
  itemListElement: services.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.t, description: x.d, url: `${SITE}/what-we-do#${x.id}` } })),
}
const faqSchema = {
  '@type': 'FAQPage', '@id': `${SITE}/#faq`,
  mainEntity: faqItems.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

const ARDENA = 'https://ardena.co.ke'
const ardenaBlock = (headingTag = 'h2', id = 'ardena-title') => `
      <div class="container cols even">
        <div class="reveal">
          <${headingTag} id="${id}" class="h2 mw-16">Ardena runs on Oryne.</${headingTag}>
          <p class="lede mt-3 mw-prose">Ardena is an online car rental platform in Kenya and a sister company of Oryne. Since August 2026, Oryne has maintained its website and its Android and iOS apps for customers, and builds the products that come next.</p>
          <blockquote class="quote">
            <p>&ldquo;Before Oryne, every change to our apps was a project of its own. Now our website and apps are updated on a steady schedule, problems are fixed quickly, and new features arrive on a plan we can see. Our team gets to focus on customers and cars, not code.&rdquo;</p>
            <footer>Ardena team</footer>
          </blockquote>
          <div class="actions mt-5"><a class="btn btn-cta" href="${ARDENA}" rel="noopener">Visit ardena.co.ke</a><a class="btn btn-line" href="/contact">Work with us like Ardena</a></div>
        </div>
        <dl class="spec">
          <div><dt>Partner</dt><dd>Ardena</dd></div>
          <div><dt>Relationship</dt><dd>Sister company (shared ownership)</dd></div>
          <div><dt>Since</dt><dd>24 August 2026</dd></div>
          <div><dt>Industry</dt><dd>Online car rental</dd></div>
          <div><dt>Market</dt><dd>Kenya</dd></div>
          <div><dt>Platforms</dt><dd>Website, Android app, iOS app</dd></div>
          <div><dt>Our role</dt><dd>Maintenance, support and new product development</dd></div>
        </dl>
      </div>`

const req = '<span class="req" aria-hidden="true">*</span>'
const reqNote = `<p class="small mt-1">Fields marked ${req} are required.</p>`
const hidden = (subject) => `<input type="hidden" name="_subject" value="${subject}" />
            <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />`
const formFoot = (label) => `<div class="actions mt-2"><button class="btn btn-cta" type="submit">${label}</button></div>
            <p class="form-status" role="status" aria-live="polite"></p>
            <p class="small">By sending this form you agree to our <a class="link" href="/privacy">Privacy Policy</a>.</p>`

/* ---------------- Home ---------------- */
page('index.html', {
  title: 'Oryne — Software Development, AI & Payment Integration Company',
  description: 'Oryne builds websites, web and mobile apps, AI solutions, e-commerce platforms, business automation and payment integrations for businesses, government and enterprise. Free consultation and fixed quotes.',
  path: '/',
  priority: '1.0',
  schema: [catalog, faqSchema],
}, 'home', `
    <section class="hero tone-white" aria-labelledby="hero-title">
      <div class="container">
        <h1 id="hero-title" class="display mw-16">We build the software your business runs on.</h1>
        <div class="hero-foot">
          <p class="lede mw-prose" style="margin:0">Websites, apps, AI assistants, online stores, automations and payment integrations. Designed, built and supported by one team, with a fixed quote before we start.</p>
          <div class="actions"><a class="btn btn-cta" href="/contact">Get a free quote</a><a class="btn btn-line" href="/what-we-do">See services</a></div>
        </div>
      </div>
${marquee()}
    </section>

    <section class="section tone-white" aria-labelledby="services-title">
      <div class="container cols">
        <div class="aside">
          <h2 id="services-title" class="h2">Services</h2>
          <p class="body mt-3 mw-prose">Hire us for one project or the whole stack. Each service is delivered by the same senior team.</p>
        </div>
        <div class="reveal">${serviceIndex()}
        </div>
      </div>
    </section>

    <section class="section tone-plum" aria-labelledby="why-title">
      <div class="container">
        <h2 id="why-title" class="sr-only">Why Oryne</h2>
        <p class="big-text mw-prose reveal" style="max-width:52rem">We are not only a development studio. We build and run our own platforms, so every client project gets the product thinking and operating discipline of a team that keeps its own systems live.</p>
        <div class="columns four mt-6 reveal">
          <div><h3>Fixed quotes</h3><p>A written scope and price before work starts. No surprise invoices.</p></div>
          <div><h3>Senior team</h3><p>You speak directly to the people designing and building your product.</p></div>
          <div><h3>Built to be secure</h3><p>We build payment systems, so security and reliability come as standard.</p></div>
          <div><h3>Support after launch</h3><p>We stay on to maintain, fix and grow what we build.</p></div>
        </div>
      </div>
    </section>

    <section class="section tone-navy" aria-labelledby="process-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="process-title" class="h2 mw-12">How a project works.</h2>
          <p class="lede mw-prose" style="align-self:end">A simple, transparent process from the first conversation to launch, and beyond.</p>
        </div>
        <div class="reveal">${steps}
        </div>
      </div>
    </section>

    <section class="section tone-plum" aria-labelledby="ardena-title">${ardenaBlock()}
    </section>

    <section class="section tone-white" aria-labelledby="sectors-title">
      <div class="container cols">
        <div class="aside">
          <h2 id="sectors-title" class="h2">Beyond projects</h2>
          <p class="body mt-3 mw-prose">The same team advises leadership teams and builds platforms of its own.</p>
        </div>
        <ul class="index reveal">
          <li><a href="/consulting"><h3>Consulting</h3><p>Strategy, architecture, AI readiness and fractional CTO support.</p><span class="go" aria-hidden="true">&rarr;</span></a></li>
          <li><a href="/ventures"><h3>Ventures</h3><p>Platforms we build and run ourselves, available to license.</p><span class="go" aria-hidden="true">&rarr;</span></a></li>
        </ul>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="venture-title" style="padding-top:0">
      <div class="container cols even">
        <div class="reveal">
          <span class="status">Our own product</span>
          <h2 id="venture-title" class="h2 mt-3 mw-16">Oryne Pay: wallets for AI agents.</h2>
          <p class="lede mt-3 mw-prose">Oryne Pay gives AI agents wallets with spending limits they cannot break, enforced by a smart contract on Stellar. The same engineering goes into every client project.</p>
          <div class="actions mt-5"><a class="btn btn-cta" href="${PAY}">Visit pay.oryne.org</a><a class="btn btn-line" href="/ventures">Our ventures</a></div>
        </div>
        <dl class="spec reveal" style="--d:100ms">
          <div><dt>What it is</dt><dd>Wallets for AI agents</dd></div>
          <div><dt>Limits</dt><dd>Budgets, per-payment caps, allowed services</dd></div>
          <div><dt>Approvals</dt><dd>Ask first above a limit</dd></div>
          <div><dt>Network</dt><dd>Stellar smart contracts</dd></div>
          <div><dt>Developers</dt><dd>TypeScript and Python SDKs</dd></div>
          <div><dt>Status</dt><dd>Live on testnet</dd></div>
        </dl>
      </div>
    </section>

    <section class="section tone-plum" aria-labelledby="plans-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="plans-title" class="h2 mw-12">Ways to work with us.</h2>
          <p class="lede mw-prose" style="align-self:end">Pick the model that fits. Every engagement starts with a free discovery call.</p>
        </div>
${plans}
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="faq-title">
      <div class="container cols">
        <div class="aside">
          <h2 id="faq-title" class="h2">Questions</h2>
          <p class="body mt-3">Anything else? Write to <a class="link" href="mailto:${EMAIL}">${EMAIL}</a>.</p>
        </div>
${faq}
      </div>
    </section>
${closing('Have a project in mind?')}
`)

/* ---------------- Services ---------------- */
page('what-we-do.html', {
  title: 'Services — Software Development, AI, E-commerce & Payment Integration | Oryne',
  description: 'Software development, AI solutions, e-commerce, business automation, payment integration, merchant services, technology consultancy and product licensing, delivered by one senior team with fixed quotes.',
  path: '/what-we-do',
  crumb: 'Services',
  priority: '0.9',
  schema: services.map((x) => ({ '@type': 'Service', '@id': `${SITE}/what-we-do#${x.id}`, name: x.t, description: x.long, serviceType: x.t, provider: { '@id': `${SITE}/#organization` }, areaServed: 'Worldwide', url: `${SITE}/what-we-do#${x.id}` })),
}, 'services', `
${pageHero('Services built around how your business makes money.', 'Websites, apps, AI, commerce, automation and payments. One senior team, fixed quotes and support after launch.',
  `<a class="btn btn-cta" href="/contact">Get a free quote</a><a class="btn btn-line" href="#plans">Ways to work with us</a>`)}

    <section class="section tone-white" aria-label="Services" style="padding-top:0">
      <div class="container">
${services.map((s) => `        <article id="${s.id}" class="detail reveal">
          <div class="detail-grid">
            <div><h2>${s.t}</h2><p>${s.long}</p><a class="link mt-3" style="display:inline-block" href="/contact">Discuss your project</a></div>
            <div><h3>What we deliver</h3><ul>${s.get.map((x) => `<li>${x}</li>`).join('')}</ul></div>
            <div><h3>Example projects</h3><ul>${s.ex.map((x) => `<li>${x}</li>`).join('')}</ul></div>
          </div>
        </article>`).join('\n')}
      </div>
    </section>

    <section class="section tone-navy" aria-labelledby="process-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="process-title" class="h2 mw-12">From first call to launch.</h2>
          <p class="lede mw-prose" style="align-self:end">The same transparent process for every project, large or small.</p>
        </div>
        <div class="reveal">${steps}
        </div>
      </div>
    </section>

    <section id="plans" class="section tone-plum" aria-labelledby="plans-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="plans-title" class="h2 mw-12">Ways to work with us.</h2>
          <p class="lede mw-prose" style="align-self:end">Fixed-price projects, a dedicated team or ongoing support.</p>
        </div>
${plans}
      </div>
    </section>
${closing('Not sure what you need? Ask us.')}
`)

/* ---------------- Ventures ---------------- */
page('ventures.html', {
  title: 'Ventures — Platforms built and run by Oryne, including Oryne Pay',
  description: 'The digital products and platforms Oryne develops, operates and licenses, starting with Oryne Pay: wallets for AI agents with spending limits enforced on Stellar.',
  path: '/ventures',
  crumb: 'Ventures',
  schema: [{ '@type': 'Organization', name: 'Ardena', url: 'https://ardena.co.ke/', description: 'Online car rental platform in Kenya and a sister company of Oryne under shared ownership. Website, Android and iOS apps maintained and developed by Oryne since August 2026.' }, { '@type': 'SoftwareApplication', name: 'Oryne Pay', url: `${PAY}/`, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', publisher: { '@id': `${SITE}/#organization` }, description: 'Wallets for AI agents with spending limits enforced by a smart contract on Stellar.' }],
}, 'ventures', `
${pageHero('Products we build, run and license.', 'Alongside client work, Oryne develops its own digital platforms. They prove our engineering in production, and partners can license them.')}

    <section class="section tone-white" aria-labelledby="pay-title" style="padding-top:0">
      <div class="container">
        <article class="venture reveal">
          <div>
            <span class="status">Live on testnet</span>
            <h2 id="pay-title" class="h2 mt-3">Oryne Pay</h2>
            <p class="lede mt-3">The mandate layer for AI agent payments. Give an agent a wallet it can spend from, with a budget, a cap per payment, approved services, an expiry and ask-first approvals, all enforced by a Soroban smart contract on Stellar.</p>
            <div class="actions mt-5"><a class="btn btn-cta" href="${PAY}">Visit pay.oryne.org</a><a class="btn btn-line" href="https://github.com/m2moryne/Oryne">GitHub</a></div>
          </div>
          <div>
            <dl class="spec">
              <div><dt>Category</dt><dd>Financial infrastructure</dd></div>
              <div><dt>For</dt><dd>Developers and agent builders</dd></div>
              <div><dt>Features</dt><dd>Wallets, mandates, approvals, audit log</dd></div>
              <div><dt>Network</dt><dd>Stellar (Soroban)</dd></div>
              <div><dt>SDKs</dt><dd>TypeScript, Python</dd></div>
            </dl>
          </div>
        </article>
      </div>
    </section>

    <section class="section tone-plum" aria-labelledby="model-title">
      <div class="container">
        <h2 id="model-title" class="h2 mw-16 mb-6">One foundation, many products.</h2>
        <div class="columns three reveal">
          <div><h3>Develop</h3><p>We design and build each product in-house, on infrastructure we already trust.</p></div>
          <div><h3>Operate</h3><p>We run it ourselves with real users, so it is proven before anyone else depends on it.</p></div>
          <div><h3>License</h3><p>Partners can license, white-label or integrate it under their own brand.</p></div>
        </div>
      </div>
    </section>

    <section id="partners" class="section tone-plum" aria-labelledby="ardena-title">
      <div class="container mb-6"><p class="lede mw-prose">Beyond our own products, we maintain and develop platforms for partner businesses.</p></div>${ardenaBlock()}
    </section>

    <section id="next" class="section tone-white" aria-labelledby="next-title">
      <div class="container cols even">
        <div class="reveal">
          <h2 id="next-title" class="h2 mw-16">More platforms on the way.</h2>
          <p class="lede mt-3 mw-prose">We are developing new products in commerce, merchant tooling and automation. If you know a market and need the technology to serve it, let us build it together.</p>
          <div class="actions mt-5"><a class="btn btn-cta" href="/contact">Partner with us</a></div>
        </div>
        <ul class="index reveal" style="--d:100ms">
          <li><div class="row"><h3>License</h3><p>Use an existing Oryne platform.</p></div></li>
          <li><div class="row"><h3>White-label</h3><p>Launch it under your own brand.</p></div></li>
          <li><div class="row"><h3>Co-build</h3><p>Start a new venture together.</p></div></li>
          <li><div class="row"><h3>Integrate</h3><p>Add Oryne Pay to your product.</p></div></li>
        </ul>
      </div>
    </section>
${closing('Want to license or partner?')}
`)

/* ---------------- About ---------------- */
page('about.html', {
  title: 'About Oryne — Oryne Northbridge Network Limited',
  description: `Oryne is the trading name of ${COMPANY}, a technology company that develops, operates and licenses digital platforms and delivers software, AI, payments and consultancy.`,
  path: '/about',
  crumb: 'About',
  schema: [{ '@type': 'AboutPage', '@id': `${SITE}/about#about`, url: `${SITE}/about`, about: { '@id': `${SITE}/#organization` } }],
}, 'about', `
${pageHero('A technology company that stands behind its work.', `Oryne is the trading name of ${COMPANY}. We build software for clients and run digital platforms of our own.`)}

    <section class="section tone-white" aria-labelledby="story-title" style="padding-top:2rem">
      <div class="container cols">
        <div class="aside"><h2 id="story-title" class="h2">Why we exist</h2></div>
        <div class="reveal">
          <p class="big-text">Too many businesses pay for software that is late, fragile or abandoned after launch. We started Oryne to do it differently: senior people, honest quotes and systems built to keep running.</p>
          <p class="body mt-4 mw-prose">Because we operate our own platforms, including Oryne Pay, we know what it takes to keep software secure, fast and reliable once real customers and real money depend on it. Every client project gets that same standard.</p>
        </div>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="lead-title" style="padding-top:0">
      <div class="container leader">
        <figure class="leader-photo reveal"><img src="/assets/img/deon-orina-founder.jpeg" alt="Deon Orina, Founder and CEO of Oryne" width="800" height="1145" loading="lazy" /></figure>
        <div class="reveal">
          <h2 id="lead-title" class="h2">Led by Deon Orina.</h2>
          <p class="lede mt-2">Founder and CEO</p>
          <p class="body mt-4 mw-prose">Deon is an engineer and two-time founder. He holds a degree in Computer Science from Egerton University and has spent years working across machine learning and distributed systems.</p>
          <p class="body mt-3 mw-prose">He also founded <a class="link" href="https://ardena.co.ke" rel="noopener">Ardena</a>, Oryne&rsquo;s sister company, an online car rental platform in Kenya. Oryne builds and maintains its website and apps.</p>
          <div class="actions mt-5">${bookBtn('btn-cta')}<a class="btn btn-line" href="https://www.linkedin.com/in/deonorinahq" rel="noopener" target="_blank">LinkedIn</a></div>
        </div>
      </div>
    </section>

    <section class="section tone-plum" aria-labelledby="mandate-title">
      <div class="container cols">
        <div class="aside"><h2 id="mandate-title" class="h2">Our mandate</h2></div>
        <div class="reveal">
          <p class="big-text">To develop, operate and manage technology-driven businesses and digital platforms, providing software development, artificial intelligence solutions, digital commerce infrastructure, business automation, merchant services, payment integration systems and technology consultancy.</p>
          <p class="body mt-4 mw-prose">We also develop, license and manage digital products, platforms and related technology-enabled services.</p>
        </div>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="values-title">
      <div class="container">
        <h2 id="values-title" class="h2 mb-6">How we work.</h2>
        <div class="columns four reveal">
          <div><h3>Trust is engineered</h3><p>When software touches money, guarantees belong in code, not promises.</p></div>
          <div><h3>Own what we ship</h3><p>The team that builds a system supports it. Quality stays honest.</p></div>
          <div><h3>Plain talk</h3><p>Clear scopes, clear prices and regular updates.</p></div>
          <div><h3>Open where it counts</h3><p>Our SDKs and contracts are open source, so anyone can check them.</p></div>
        </div>
      </div>
    </section>

    <section class="section tone-navy" aria-labelledby="facts-title">
      <div class="container">
        <h2 id="facts-title" class="sr-only">At a glance</h2>
        <div class="facts reveal">
          <div><strong>8</strong><span>Service areas across software, AI, commerce and payments</span></div>
          <div><strong>3</strong><span>Ways to engage: project, team or retainer</span></div>
          <div><strong>1</strong><span>Live platform of our own: Oryne Pay</span></div>
          <div><strong>100%</strong><span>Code ownership handed to clients</span></div>
        </div>
      </div>
    </section>
${closing('Let&rsquo;s work together.')}
`)

/* ---------------- Contact ---------------- */
page('contact.html', {
  title: 'Contact Oryne — Request a Free Quote or Consultation',
  description: 'Tell Oryne about your software, AI, payments or consulting project. Free discovery call and a fixed-price proposal.',
  path: '/contact',
  crumb: 'Contact',
  priority: '0.8',
  schema: [{ '@type': 'ContactPage', '@id': `${SITE}/contact#contact`, url: `${SITE}/contact`, about: { '@id': `${SITE}/#organization` } }],
}, 'contact', `
${pageHero('Tell us about your project.', 'Share a few details and we will get back to you to set up a free discovery call. No commitment.',
  `<a class="btn btn-cta" href="#form-title">Request a quote</a>${bookBtn()}`)}

    <section class="section tone-navy" aria-labelledby="form-title">
      <div class="container cols">
        <div class="aside">
          <h2 class="h3">What happens next</h2>
          <ol class="steps-list mt-3">
            <li><h3>We review your request</h3><p>We read every enquiry and reply by email.</p></li>
            <li><h3>Free discovery call</h3><p>A short call about your goals, timeline and budget.</p></li>
            <li><h3>Proposal and fixed quote</h3><p>A written scope, timeline and price. No obligation.</p></li>
          </ol>
          <p class="body mt-4">Or email <a class="link" href="mailto:${EMAIL}">${EMAIL}</a></p>${callCard()}
        </div>
        <div class="form-card">
          <div class="tabs" role="tablist" aria-label="Type of message">
            <button type="button" role="tab" id="tab-quote" aria-controls="panel-quote" aria-selected="true">Request a quote</button>
            <button type="button" role="tab" id="tab-enquiry" aria-controls="panel-enquiry" aria-selected="false" tabindex="-1">General enquiry</button>
          </div>
          <div id="panel-quote" role="tabpanel" aria-labelledby="tab-quote">
            <h2 id="form-title" class="h3">Request a free quote</h2>
            <p class="small mt-1">Fields marked <span class="req" aria-hidden="true">*</span> are required.</p>
            <form class="form mt-4 js-form js-steps" action="https://formspree.io/f/xeagywel" method="POST" data-success="Thank you. Your quote request is on its way. We will reply by email to set up a free discovery call.">
              ${hidden('New quote request from oryne.org')}
              <fieldset class="step" data-title="Your project">
                <legend class="sr-only">Your project</legend>
                <div class="field"><span class="label" id="topic-label">What do you need? ${req} <span class="hint">Choose all that apply</span></span>
                  <div class="chips" role="group" aria-labelledby="topic-label" data-required="Choose at least one option.">
${[...services.map((s) => s.t), 'Consulting', 'Something else'].map((t, i) => `                    <label class="chip"><input type="checkbox" name="topic" value="${t}" /><span>${t}</span></label>`).join(String.fromCharCode(10))}
                  </div>
                </div>
                <div class="field"><label for="message">Project details ${req}</label><textarea id="message" name="message" placeholder="What are you building, who is it for, and what should it do?" required></textarea></div>
              </fieldset>
              <fieldset class="step" data-title="Budget and timeline">
                <legend class="sr-only">Budget and timeline</legend>
                <div class="field"><span class="label" id="budget-label">Estimated budget</span>
                  <div class="chips" role="radiogroup" aria-labelledby="budget-label">
${['Not sure yet', 'Under $1,000', '$1,000 – $5,000', '$5,000 – $20,000', '$20,000+'].map((t, i) => `                    <label class="chip"><input type="radio" name="budget" value="${t}"${i === 0 ? ' checked' : ''} /><span>${t}</span></label>`).join(String.fromCharCode(10))}
                  </div>
                </div>
                <div class="field"><span class="label" id="when-label">When do you need it?</span>
                  <div class="chips" role="radiogroup" aria-labelledby="when-label">
${['As soon as possible', 'Within 1 to 3 months', 'Within 3 to 6 months', 'Flexible'].map((t, i) => `                    <label class="chip"><input type="radio" name="timeline" value="${t}"${i === 3 ? ' checked' : ''} /><span>${t}</span></label>`).join(String.fromCharCode(10))}
                  </div>
                </div>
              </fieldset>
              <fieldset class="step" data-title="Your details">
                <legend class="sr-only">Your details</legend>
                <div class="two">
                  <div class="field"><label for="name">Full name ${req}</label><input id="name" name="name" autocomplete="name" required /></div>
                  <div class="field"><label for="email">Email ${req}</label><input id="email" name="email" type="email" autocomplete="email" required /></div>
                </div>
                <div class="two">
                  <div class="field"><label for="company">Company or organisation</label><input id="company" name="company" autocomplete="organization" /></div>
                  <div class="field"><label for="phone">Phone or WhatsApp</label><input id="phone" name="phone" type="tel" autocomplete="tel" /></div>
                </div>
              </fieldset>
              ${formFoot('Send request')}
            </form>
          </div>
          <div id="panel-enquiry" role="tabpanel" aria-labelledby="tab-enquiry" hidden>
            <h2 class="h3">General enquiry</h2>
            <p class="small mt-1">Questions, partnerships, press, careers or suppliers. Fields marked ${req} are required.</p>
            <form class="form mt-4 js-form" action="https://formspree.io/f/myewrabe" method="POST" data-success="Thank you. Your message is on its way. We will reply by email.">
              ${hidden('New general enquiry from oryne.org')}
              <div class="two">
                <div class="field"><label for="g-name">Full name ${req}</label><input id="g-name" name="name" autocomplete="name" required /></div>
                <div class="field"><label for="g-email">Email ${req}</label><input id="g-email" name="email" type="email" autocomplete="email" required /></div>
              </div>
              <div class="two">
                <div class="field"><label for="g-org">Organisation</label><input id="g-org" name="organisation" autocomplete="organization" /></div>
                <div class="field"><label for="g-phone">Phone or WhatsApp</label><input id="g-phone" name="phone" type="tel" autocomplete="tel" /></div>
              </div>
              <div class="field"><label for="g-subject">Subject ${req}</label>
                <select id="g-subject" name="subject" required>
                  <option value="" selected disabled>Choose one</option>
                  <option>General question</option><option>Partnership</option><option>Media and press</option><option>Careers</option><option>Supplier or vendor</option><option>Oryne Pay</option><option>Something else</option>
                </select>
              </div>
              <div class="field"><label for="g-message">Message ${req}</label><textarea id="g-message" name="message" required></textarea></div>
              ${formFoot('Send message')}
            </form>
          </div>
        </div>
      </div>
    </section>
`)

/* ---------------- 404 ---------------- */
page('404.html', { title: 'Page not found — Oryne', description: 'This page does not exist.', path: '/404' }, '', `
${pageHero('We couldn&rsquo;t find that page.', 'Looking for the AI agent wallets? Oryne Pay now lives at pay.oryne.org.',
  `<a class="btn btn-cta" href="/">Back home</a><a class="btn btn-line" href="${PAY}">Go to Oryne Pay</a>`)}
`)

/* ---------------- Consulting ---------------- */
const consult = [
  ['Digital strategy and roadmaps', 'Where technology can grow revenue or cut cost in your business, and a costed, phased plan to get there.'],
  ['AI readiness and adoption', 'Which processes AI can safely take on, what data you need, the risks, and a pilot to prove the value.'],
  ['Payments and fintech advisory', 'Choosing gateways and rails, designing payment flows, reconciliation and settlement, and working with banks and providers.'],
  ['Architecture and security review', 'An independent review of your systems and code, with a prioritised list of what to fix and why.'],
  ['Technical due diligence', 'For investors and acquirers: an honest assessment of a product, its code, its team and its risks.'],
  ['Fractional CTO', 'Senior technical leadership a few days a month: hiring, vendors, architecture and delivery oversight.'],
  ['Procurement and specification support', 'Writing technical specifications and RFPs, evaluating vendor bids and overseeing delivery on your behalf.'],
  ['Digital transformation', 'Moving paper and spreadsheet processes onto reliable systems, with training and change support for your staff.'],
]
page('consulting.html', {
  title: 'Technology Consulting — Strategy, AI, Payments & Fractional CTO | Oryne',
  description: 'Independent technology consulting from Oryne: digital strategy, AI readiness, payments and fintech advisory, architecture and security reviews, due diligence, procurement support and fractional CTO services.',
  path: '/consulting',
  crumb: 'Consulting',
  priority: '0.9',
  schema: [{ '@type': 'Service', '@id': `${SITE}/consulting#service`, name: 'Technology consulting', serviceType: 'Technology consulting', provider: { '@id': `${SITE}/#organization` }, areaServed: 'Worldwide',
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Consulting services', itemListElement: consult.map(([t, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t, description: d } })) } }],
}, 'consulting', `
${pageHero('Technology advice from people who build.', 'Independent consulting for leadership teams, investors and public bodies. We build and run software ourselves, so our advice is practical, costed and deliverable.',
  `<a class="btn btn-cta" href="#consult-form">Book a consultation</a>${bookBtn()}`)}

    <section class="section tone-white" aria-labelledby="areas-title" style="padding-top:0">
      <div class="container cols">
        <div class="aside"><h2 id="areas-title" class="h2">What we advise on</h2></div>
        <ul class="index reveal">
${consult.map(([t, d]) => `          <li><div class="row"><h3>${t}</h3><p>${d}</p></div></li>`).join('\n')}
        </ul>
      </div>
    </section>

    <section id="engagements" class="section tone-plum" aria-labelledby="eng-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="eng-title" class="h2 mw-12">How we engage.</h2>
          <p class="lede mw-prose" style="align-self:end">Start small with an assessment, then keep us on only if it is useful.</p>
        </div>
        <div class="plans reveal">
          <article class="plan"><h3>Assessment</h3><p>A fixed-scope review of one question: a system, a decision or a plan.</p><ul><li>Interviews and review</li><li>Written findings and recommendations</li><li>Presentation to your team</li><li>Fixed fee agreed upfront</li></ul><a class="btn btn-line" href="/contact">Request an assessment</a></article>
          <article class="plan featured"><span class="tag">For leadership teams</span><h3>Advisory retainer</h3><p>Ongoing access to senior technical advice as decisions come up.</p><ul><li>Regular strategy sessions</li><li>Vendor and hiring support</li><li>Review of plans and proposals</li><li>Monthly fee, cancel with notice</li></ul><a class="btn btn-cta" href="/contact">Discuss a retainer</a></article>
          <article class="plan"><h3>Fractional CTO</h3><p>A part-time technology lead embedded in your organisation.</p><ul><li>Owns the technical roadmap</li><li>Leads developers and vendors</li><li>Reports to founders or the board</li><li>Set days each month</li></ul><a class="btn btn-line" href="/contact">Talk to us</a></article>
        </div>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="who-title">
      <div class="container">
        <h2 id="who-title" class="h2 mb-6">Who we advise.</h2>
        <div class="columns four reveal">
          <div><h3>Founders and SMEs</h3><p>Deciding what to build, what to buy and how much to spend.</p></div>
          <div><h3>Enterprises</h3><p>Modernising systems, adding AI and integrating payments.</p></div>
          <div><h3>Investors</h3><p>Technical due diligence before investing or acquiring.</p></div>
          <div><h3>Public sector and NGOs</h3><p>Specifications, procurement and delivery oversight.</p></div>
        </div>
      </div>
    </section>
    <section id="consult-form" class="section tone-navy" aria-labelledby="consult-title">
      <div class="container cols">
        <div class="aside">
          <h2 class="h2 mw-12">Book a consultation.</h2>
          <p class="lede mt-3">Tell us what you are deciding or what worries you. We reply to arrange a first conversation, free of charge, and then propose the right engagement.</p>
          <ol class="steps-list mt-4">
            <li><h3>Free first conversation</h3><p>Thirty to sixty minutes to understand the question.</p></li>
            <li><h3>Written proposal</h3><p>Scope, approach, timeline and a fixed fee.</p></li>
            <li><h3>Work begins</h3><p>Assessment, retainer or fractional CTO, as agreed.</p></li>
          </ol>${callCard()}
        </div>
        <div class="form-card">
          <h2 id="consult-title" class="h3">Consultation request</h2>
          ${reqNote}
          <form class="form mt-4 js-form" action="https://formspree.io/f/xaeorzly" method="POST" data-success="Thank you. Your consultation request is on its way. We will reply by email to arrange a first conversation.">
            ${hidden('New consultation request from oryne.org')}
            <div class="two">
              <div class="field"><label for="c-name">Full name ${req}</label><input id="c-name" name="name" autocomplete="name" required /></div>
              <div class="field"><label for="c-email">Email ${req}</label><input id="c-email" name="email" type="email" autocomplete="email" required /></div>
            </div>
            <div class="two">
              <div class="field"><label for="c-org">Organisation</label><input id="c-org" name="organisation" autocomplete="organization" /></div>
              <div class="field"><label for="c-role">Your role</label><input id="c-role" name="role" autocomplete="organization-title" /></div>
            </div>
            <div class="two">
              <div class="field"><label for="c-area">Area of advice ${req}</label>
                <select id="c-area" name="area" required>
                  <option value="" selected disabled>Choose one</option>
${consult.map(([t]) => `                  <option>${t}</option>`).join('\n')}
                  <option>Something else</option>
                </select>
              </div>
              <div class="field"><label for="c-type">Preferred engagement</label>
                <select id="c-type" name="engagement">
                  <option>Not sure yet</option><option>Assessment</option><option>Advisory retainer</option><option>Fractional CTO</option>
                </select>
              </div>
            </div>
            <div class="field"><label for="c-phone">Phone or WhatsApp</label><input id="c-phone" name="phone" type="tel" autocomplete="tel" /></div>
            <div class="field"><label for="c-message">What would you like advice on? ${req}</label><textarea id="c-message" name="message" placeholder="The decision, problem or plan, and any deadline." required></textarea></div>
            ${formFoot('Request consultation')}
          </form>
        </div>
      </div>
    </section>
`)

/* ---------------- Legal ---------------- */
const NL = '\n'
const slug = (t) => t.toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
for (const doc of legalDocs) {
  page(doc.file, { title: doc.metaTitle, description: doc.description, path: doc.path, crumb: doc.short, priority: '0.4' }, '', `
    <section class="page-hero tone-white" aria-labelledby="page-title">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/legal">Legal</a><span>/</span><span>${doc.short}</span></nav>
        <h1 id="page-title" class="display mw-16">${doc.title}</h1>
        <div class="hero-foot">
          <p class="lede mw-prose" style="margin:0">${doc.summary}</p>
          <p class="small" style="text-align:right">Effective ${EFFECTIVE}</p>
        </div>
      </div>
    </section>

    <section class="section tone-white" style="padding-top:0">
      <div class="container cols">
        <nav class="aside toc" aria-label="Contents">
          <h2 class="small">Contents</h2>
          <ol>
${doc.sections.map(([h], n) => `            <li><a href="#${slug(h)}">${n + 1}. ${h}</a></li>`).join(NL)}
          </ol>
        </nav>
        <article class="prose legal">
          <p class="intro">${doc.intro}</p>
${doc.sections.map(([h, body], n) => `          <section id="${slug(h)}"><h2>${n + 1}. ${h}</h2>${body}</section>`).join(NL)}
          <p class="small mt-5">Questions about this document? Email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
        </article>
      </div>
    </section>
`)
}

page('legal.html', {
  title: 'Legal — Terms, Policies and Agreements | Oryne',
  description: 'Oryne’s terms of business, privacy policy, website terms, data processing terms, service levels, anti-bribery and ethics policy and responsible AI policy.',
  path: '/legal', crumb: 'Legal', priority: '0.5',
}, '', `
${pageHero('Legal', `The terms and policies that govern our work with clients, partners and visitors. ${LEGAL_NAME} is registered in Kenya, company no. ${COMPANY_NO}.`)}
    <section class="section tone-white" style="padding-top:0">
      <div class="container">
        <ul class="index">
${legalDocs.map((d) => `          <li><a href="${d.path}"><h3>${d.title}</h3><p>${d.summary}</p><span class="go" aria-hidden="true">&rarr;</span></a></li>`).join(NL)}
        </ul>
      </div>
    </section>
`)

/* ---------------- Sitemap, robots, manifest ---------------- */
const today = new Date().toISOString().slice(0, 10)
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((u) => `  <url><loc>${SITE}${u.path}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`)
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`)
writeFileSync(join(OUT, 'site.webmanifest'), JSON.stringify({
  name: 'Oryne', short_name: 'Oryne', description: 'Software, AI and payment systems for businesses.',
  start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: '#3b2352',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2) + '\n')

console.log('done')
