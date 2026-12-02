// Generates the static pages (shared head, header, footer). Edit here, then run: node scripts/build.mjs .
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

const OUT = process.argv[2] || '.'
const SITE = 'https://oryne.org'
const PAY = 'https://pay.oryne.org'
const COMPANY = 'Oryne Northbridge Network Limited'
const EMAIL = 'info@oryne.org'

const nav = [
  { href: '/what-we-do', label: 'Services', key: 'services' },
  { href: '/ventures', label: 'Ventures', key: 'ventures' },
  { href: '/about', label: 'About', key: 'about' },
  { href: '/contact', label: 'Contact', key: 'contact' },
]

/* ---------------- Shared chrome ---------------- */
const head = ({ title, description, path }) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${SITE}${path}" />
  <meta name="theme-color" content="#ffffff" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Oryne" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${SITE}${path}" />
  <meta property="og:image" content="${SITE}/assets/brand/oryne-logo-512.png" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:site" content="@oryneorg" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/css/site.css" />
${path === '/' ? `  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "${SITE}/#organization",
    "name": "Oryne",
    "legalName": "${COMPANY}",
    "url": "${SITE}/",
    "logo": "${SITE}/assets/brand/oryne-logo-512.png",
    "email": "${EMAIL}",
    "sameAs": ["https://x.com/oryneorg", "https://github.com/m2moryne/Oryne"],
    "description": "Oryne builds and runs software, AI, e-commerce, business automation and payment systems for businesses."
  }
  </script>
` : ''}</head>`

const header = (active) => `
<body class="tone-white">
  <a class="skip" href="#main">Skip to content</a>
  <header class="nav-wrap">
    <div class="nav">
      <a class="nav-logo" href="/" aria-label="Oryne, home"><img src="/assets/brand/oryne-logo.svg" alt="Oryne" width="112" height="30" /></a>
      <nav class="nav-links" aria-label="Primary">
${nav.map((l) => `        <a href="${l.href}"${l.key === active ? ' aria-current="page"' : ''}>${l.label}</a>`).join('\n')}
      </nav>
      <a class="btn btn-dark btn-sm nav-cta" href="/contact">Get a quote</a>
      <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span class="i-open">Menu</span><span class="i-close">Close</span></button>
    </div>
  </header>
  <div id="mobile-menu" class="mobile-menu tone-ink">
    <nav aria-label="Mobile">
      <ul>
        <li><a href="/"${active === 'home' ? ' aria-current="page"' : ''}>Home</a></li>
${nav.map((l) => `        <li><a href="${l.href}"${l.key === active ? ' aria-current="page"' : ''}>${l.label}</a></li>`).join('\n')}
      </ul>
    </nav>
    <div class="actions">
      <a class="btn btn-light" href="/contact">Get a quote</a>
      <a class="btn btn-line" href="mailto:${EMAIL}">${EMAIL}</a>
    </div>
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
          <div><h2>Company</h2><ul><li><a href="/about">About</a></li><li><a href="/what-we-do">Services</a></li><li><a href="/ventures">Ventures</a></li><li><a href="/contact">Contact</a></li></ul></div>
          <div><h2>Ventures</h2><ul><li><a href="${PAY}">Oryne Pay</a></li><li><a href="${PAY}/docs">Oryne Pay docs</a></li></ul></div>
          <div><h2>Open source</h2><ul><li><a href="https://github.com/m2moryne/Oryne">GitHub</a></li><li><a href="https://www.npmjs.com/org/oryne">npm</a></li><li><a href="https://pypi.org/project/oryne/">PyPI</a></li></ul></div>
          <div><h2>Connect</h2><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="https://x.com/oryneorg">X</a></li></ul></div>
        </div>
      </div>
      <div class="footer-legal">
        <p>&copy; <span data-year>2026</span> ${COMPANY}. All rights reserved.</p>
        <a href="/privacy">Privacy</a>
      </div>
    </div>
  </footer>
  <script src="/assets/js/site.js" defer></script>
</body>
</html>
`

const page = (file, meta, active, body) => writeFileSync(join(OUT, file), head(meta) + header(active) + body + footer)

/* ---------------- Content ---------------- */
const services = [
  { id: 'software', t: 'Software development',
    d: 'Websites, web and mobile apps, APIs and dashboards.',
    long: 'From a company website to a full platform with accounts, dashboards and integrations. We design the product, write clean, tested code and stay on to maintain it after launch.',
    get: ['Websites and landing pages', 'Web and mobile applications', 'APIs and backend systems', 'Admin dashboards and portals'],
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
            <a class="btn btn-light" href="/contact">Talk to us</a>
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

const closing = (title) => `
    <section class="closing tone-ink" aria-labelledby="closing-title">
      <div class="container">
        <h2 id="closing-title" class="display mw-16 reveal">${title}</h2>
        <div class="reveal"><a class="mail" href="mailto:${EMAIL}">${EMAIL}</a></div>
        <div class="actions mt-5 reveal"><a class="btn btn-light" href="/contact">Get a free quote</a><a class="btn btn-line" href="/what-we-do">See services</a></div>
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

/* ---------------- Home ---------------- */
page('index.html', {
  title: 'Oryne — Software, AI and payment systems for your business',
  description: `${COMPANY} builds websites, apps, AI solutions, e-commerce, business automation and payment integrations. Get a free quote.`,
  path: '/',
}, 'home', `
    <section class="hero tone-white" aria-labelledby="hero-title">
      <div class="container">
        <h1 id="hero-title" class="display mw-16">We build the software your business runs on.</h1>
        <div class="hero-foot">
          <p class="lede mw-prose" style="margin:0">Websites, apps, AI assistants, online stores, automations and payment integrations. Designed, built and supported by one team, with a fixed quote before we start.</p>
          <div class="actions"><a class="btn btn-dark" href="/contact">Get a free quote</a><a class="btn btn-line" href="/what-we-do">See services</a></div>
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

    <section class="section tone-ink" aria-labelledby="process-title">
      <div class="container">
        <div class="cols even mb-6">
          <h2 id="process-title" class="h2 mw-12">How a project works.</h2>
          <p class="lede mw-prose" style="align-self:end">A simple, transparent process from the first conversation to launch, and beyond.</p>
        </div>
        <div class="reveal">${steps}
        </div>
      </div>
    </section>

    <section class="section tone-white" aria-labelledby="venture-title">
      <div class="container cols even">
        <div class="reveal">
          <span class="status">Our own product</span>
          <h2 id="venture-title" class="h2 mt-3 mw-16">Oryne Pay: wallets for AI agents.</h2>
          <p class="lede mt-3 mw-prose">Oryne Pay gives AI agents wallets with spending limits they cannot break, enforced by a smart contract on Stellar. The same engineering goes into every client project.</p>
          <div class="actions mt-5"><a class="btn btn-dark" href="${PAY}">Visit pay.oryne.org</a><a class="btn btn-line" href="/ventures">Our ventures</a></div>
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
  title: 'Services — Oryne',
  description: 'Software development, AI solutions, e-commerce, business automation, payment integration, merchant services, technology consultancy and product licensing.',
  path: '/what-we-do',
}, 'services', `
${pageHero('Services built around how your business makes money.', 'Websites, apps, AI, commerce, automation and payments. One senior team, fixed quotes and support after launch.',
  `<a class="btn btn-dark" href="/contact">Get a free quote</a><a class="btn btn-line" href="#plans">Ways to work with us</a>`)}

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

    <section class="section tone-ink" aria-labelledby="process-title">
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
  title: 'Ventures — Oryne',
  description: 'The digital products and platforms Oryne develops, operates and licenses, starting with Oryne Pay: wallets for AI agents on Stellar.',
  path: '/ventures',
}, 'ventures', `
${pageHero('Products we build, run and license.', 'Alongside client work, Oryne develops its own digital platforms. They prove our engineering in production, and partners can license them.')}

    <section class="section tone-white" aria-labelledby="pay-title" style="padding-top:0">
      <div class="container">
        <article class="venture reveal">
          <div>
            <span class="status">Live on testnet</span>
            <h2 id="pay-title" class="h2 mt-3">Oryne Pay</h2>
            <p class="lede mt-3">The mandate layer for AI agent payments. Give an agent a wallet it can spend from, with a budget, a cap per payment, approved services, an expiry and ask-first approvals, all enforced by a Soroban smart contract on Stellar.</p>
            <div class="actions mt-5"><a class="btn btn-dark" href="${PAY}">Visit pay.oryne.org</a><a class="btn btn-line" href="https://github.com/m2moryne/Oryne">GitHub</a></div>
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

    <section id="next" class="section tone-white" aria-labelledby="next-title">
      <div class="container cols even">
        <div class="reveal">
          <h2 id="next-title" class="h2 mw-16">More platforms on the way.</h2>
          <p class="lede mt-3 mw-prose">We are developing new products in commerce, merchant tooling and automation. If you know a market and need the technology to serve it, let us build it together.</p>
          <div class="actions mt-5"><a class="btn btn-dark" href="/contact">Partner with us</a></div>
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
  title: 'About — Oryne',
  description: `Oryne is the trading name of ${COMPANY}, a technology company that develops, operates and licenses digital platforms.`,
  path: '/about',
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

    <section class="section tone-ink" aria-labelledby="facts-title">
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
  title: 'Contact — Get a free quote — Oryne',
  description: 'Tell Oryne about your project and get a free discovery call and fixed-price proposal.',
  path: '/contact',
}, 'contact', `
${pageHero('Tell us about your project.', 'Share a few details and we will get back to you to set up a free discovery call. No commitment.')}

    <section class="section tone-white" aria-labelledby="form-title" style="padding-top:0">
      <div class="container cols">
        <div class="aside">
          <h2 class="h3">What happens next</h2>
          <ol class="steps-list mt-3">
            <li><h3>We review your request</h3><p>We read every enquiry and reply by email.</p></li>
            <li><h3>Free discovery call</h3><p>A short call about your goals, timeline and budget.</p></li>
            <li><h3>Proposal and fixed quote</h3><p>A written scope, timeline and price. No obligation.</p></li>
          </ol>
          <p class="body mt-4">Or email <a class="link" href="mailto:${EMAIL}">${EMAIL}</a></p>
        </div>
        <div class="rule-top">
          <h2 id="form-title" class="h3">Request a free quote</h2>
          <form id="contact-form" class="form mt-4">
            <div class="two">
              <div class="field"><label for="name">Full name</label><input id="name" name="name" autocomplete="name" required /></div>
              <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required /></div>
            </div>
            <div class="two">
              <div class="field"><label for="company">Company (optional)</label><input id="company" name="company" autocomplete="organization" /></div>
              <div class="field"><label for="phone">Phone or WhatsApp (optional)</label><input id="phone" name="phone" type="tel" autocomplete="tel" /></div>
            </div>
            <div class="two">
              <div class="field"><label for="topic">What do you need?</label>
                <select id="topic" name="topic">
${services.map((s) => `                  <option>${s.t}</option>`).join('\n')}
                  <option>Partnership</option><option>Something else</option>
                </select>
              </div>
              <div class="field"><label for="budget">Estimated budget</label>
                <select id="budget" name="budget">
                  <option>Not sure yet</option><option>Under $1,000</option><option>$1,000 – $5,000</option><option>$5,000 – $20,000</option><option>$20,000+</option>
                </select>
              </div>
            </div>
            <div class="field"><label for="message">Project details</label><textarea id="message" name="message" placeholder="What are you building, who is it for, and when do you need it?" required></textarea></div>
            <div class="actions mt-2"><button class="btn btn-dark" type="submit">Send request</button></div>
            <p class="small">Sending opens your email app with your request addressed to ${EMAIL}.</p>
          </form>
        </div>
      </div>
    </section>
`)

/* ---------------- Privacy ---------------- */
page('privacy.html', {
  title: 'Privacy — Oryne',
  description: `How ${COMPANY} handles information on oryne.org.`,
  path: '/privacy',
}, '', `
${pageHero('Privacy', `How ${COMPANY} (&ldquo;Oryne&rdquo;) handles information on this website.`)}
    <section class="section tone-white" style="padding-top:0">
      <div class="container prose">
        <h2>This website</h2>
        <p>oryne.org is an information site. It has no accounts, sets no tracking cookies and runs no analytics. Fonts are loaded from Google Fonts, which receives your IP address when the page loads.</p>
        <h2>When you contact us</h2>
        <p>If you email us, including through the quote form (which opens your own email app), we receive what you send: your name, contact details, company, budget and message. We use it only to reply and to follow up on your enquiry, and we do not sell it or share it for marketing.</p>
        <h2>Our products</h2>
        <p>Products such as Oryne Pay have their own privacy policies, which apply when you use them. See <a href="${PAY}/privacy">pay.oryne.org/privacy</a>.</p>
        <h2>Your rights</h2>
        <p>You can ask us what we hold about you, or ask us to correct or delete it, by writing to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
        <p style="margin-top:2rem;font-size:.85rem">Last updated: 2 December 2026.</p>
      </div>
    </section>
`)

/* ---------------- 404 ---------------- */
page('404.html', { title: 'Page not found — Oryne', description: 'This page does not exist.', path: '/404' }, '', `
${pageHero('We couldn&rsquo;t find that page.', 'Looking for the AI agent wallets? Oryne Pay now lives at pay.oryne.org.',
  `<a class="btn btn-dark" href="/">Back home</a><a class="btn btn-line" href="${PAY}">Go to Oryne Pay</a>`)}
`)

console.log('done')
