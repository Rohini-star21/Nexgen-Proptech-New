// ALL the text of the website lives here — it is copied word-for-word
// from the original NexGen Proptech pages. Edit words here only.

// HD photos load from Unsplash (free Unsplash License). If there is no internet,
// the local picture in src/assets is shown instead (see components/Photo.jsx).
// To change a photo: replace the id after hd( , or set src to your own import.
import imgFull from '../assets/full.webp'
import imgWide from '../assets/wide.webp'
import imgTowers from '../assets/towers.webp'
import imgWarehouse from '../assets/warehouse.webp'
import imgCrane from '../assets/crane.webp'
import imgGlobe from '../assets/globe.webp'
import imgLens from '../assets/lens.webp'

const hd = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=85`

export const PHOTOS = {
  heroBg: { src: hd('1486406146926-c627a92ad1ab'), fallback: imgWide, alt: '' },
  full: { src: hd('1765145138073-9c6dc00a9f84'), fallback: imgFull, alt: 'Modern office towers lit up at dusk' },
  wide: { src: hd('1661630804516-10393c1bb0a8'), fallback: imgWide, alt: 'City skyline of high-rise towers' },
  towers: { src: hd('1435575653489-b0873ec954e2'), fallback: imgTowers, alt: 'Glass office tower seen from below' },
  warehouse: { src: hd('1531683760080-7bb28a630bd7'), fallback: imgWarehouse, alt: 'Aerial view of trucks at a logistics warehouse' },
  crane: { src: hd('1775225057945-f220a536ef2a'), fallback: imgCrane, alt: 'Skyscrapers with a construction crane' },
  globe: { src: hd('1551288049-bebda4e38f71'), fallback: imgGlobe, alt: 'Analytics charts on a laptop screen' },
  lens: { src: hd('1775163024488-e88e4a71179f'), fallback: imgLens, alt: 'Two professionals reviewing investment documents' },
}

export const NAV_LINKS = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Projects', page: 'projects' },
  { label: 'Contact', page: 'contact' },
]

// ---------- HOME ----------
export const HERO = {
  eyebrow: 'NexGen Proptech',
  title: 'Accelerate Your Real Estate Returns',
  slides: [
    { text: 'Invest in pre-leased commercial assets and curated real-estate portfolios that deliver predictable monthly cashflow and long-term wealth appreciation.', button: 'Explore Project', to: 'projects' },
    { text: 'Our data-driven platform simplifies every step so you can grow passive income today.', button: 'Read More', to: 'about' },
  ],
}

export const EXPLORE = {
  title: 'Explore Live Investment Opportunities',
  text: 'Browse pre-leased commercial assets, view AI-driven yield forecasts and reserve your fraction in minutes. All listings include virtual tours, legal reports and transparent pricing.',
  counterLabel: 'Curated Properties',
  counterValue: 1,
}

export const ABOUT_US = {
  label: 'About Us',
  title: 'Your End-to-End PropTech Investment Partner',
  p1: 'We combine deep asset expertise with cutting-edge technology to unlock institutional-grade commercial real-estate opportunities for every investor. Our AI-powered underwriting engine, 24/7 asset monitoring and fractional ownership model deliver transparency, liquidity and superior risk-adjusted returns.',
  p2: 'Backed by SEBI-registered trustees and an independent escrow mechanism, every rupee you deploy is ring-fenced and auditable in real time. From acquisition to exit, our ISO-certified processes, quarterly investor calls and on-demand capital-market insights keep you informed, empowered and in control of your commercial real-estate portfolio.',
}

export const INSIGHTS = {
  label: 'Insights',
  title: 'Data-Driven Insights for Smarter Real-Estate Decisions',
  text: 'Stay ahead of market cycles with weekly CRE trend reports, rental yield heat-maps and cap-rate forecasts. Our research covers micro-market supply, tenant credit scores and exit liquidity so you invest only in high-performing assets.',
  list: [
    'Pre-leased Grade-A Office Analytics',
    'Rental Yield & IRR Forecasts',
    'Tenant Credit-Risk Scoring',
    'Micro-Market Vacancy Heat-Maps',
    'Exit Liquidity & Capitalisation Rate Trends',
    'Fractional Ownership Case Studies',
    'Whitepapers on REIT vs. Direct CRE',
    'Regulatory & Tax Optimization Guides',
  ],
}

export const TOOLS_HEAD = { title: 'Powerful CRE Investment Tools at Your Fingertips', button: 'Contact us' }
export const TOOLS = [
  { id: 'market', photo: 'wide', icon: 'shop', title: 'Curated Asset Marketplace',
    text: 'Vetted pre-leased offices, warehouses and retail assets with detailed due-diligence reports and 3D virtual tours.' },
  { id: 'ai', photo: 'globe', icon: 'chip', title: 'AI-Powered Underwriting',
    text: 'Machine-learning models analyse tenant credit, lease terms and macro data to forecast cashflows and downside risk.' },
  { id: 'fraction', photo: 'towers', icon: 'pie', title: 'Fractional Ownership',
    text: 'Start investing with ₹25 lakh and co-own marquee properties while earning proportionate rent and capital gains.' },
  { id: 'dash', photo: 'lens', icon: 'gauge', title: 'Transparent Dashboards',
    text: 'Track rental receipts, occupancy rates and IRR in real time across your entire portfolio on web or mobile.' },
  { id: 'hassle', photo: 'warehouse', icon: 'gears', title: 'Zero-Management Hassle',
    text: 'Our asset managers handle leasing, maintenance and compliance so you enjoy truly passive income.' },
  { id: 'exit', photo: 'crane', icon: 'swap', title: 'Swift Exit Liquidity',
    text: 'Resell your fractions on our secondary market or opt for asset buy-back after lock-in—exit when you decide.' },
]

export const PROCESS = {
  label: 'Simple Plans, Powerful Execution',
  title: 'Inside Our 4-Step Investment Process',
  sub: 'Your Vision, Our Expertise',
  text: 'Browse curated listings → Analyse AI reports → Invest online in minutes → Monitor returns 24/7. Transparent, secure and entirely digital.',
  steps: ['Browse curated listings', 'Analyse AI reports', 'Invest online in minutes', 'Monitor returns 24/7'],
  divider: '—',
  button: 'Explore More',
}

export const FAQ_TITLE = 'FREQUENTLY ASKED QUESTIONS'
// "list" (optional) = bullet points shown under the answer
export const FAQS = [
  { q: 'What is the minimum investment amount?',
    a: 'You can begin fractional ownership in pre-leased Grade-A properties with as little as $30,000, enabling diversification across multiple assets without large capital outlays.' },
  { q: 'How are rental yields distributed?',
    a: 'Monthly rentals flow directly from the tenant to an escrow account managed by an independent trustee. After statutory deductions, your pro-rata share is credited to your registered bank account on the 7th of every month.' },
  { q: 'What happens if a tenant vacates?',
    a: 'Our asset-management team activates a 90-day re-leasing playbook—market analysis, broker outreach, fit-out subsidies and digital marketing—to secure a new tenant. Historical data shows average re-leasing within 75 days, and a reserve fund covers any interim income shortfall.' },
  { q: 'Are these investments regulated?',
    a: 'Yes. Every special-purpose vehicle (SPV) is incorporated under Indian LLP regulations, filings are made with the Registrar of Companies, and trustees are registered with SEBI. Additionally, all investment documents are executed on non-judicial stamp paper and stored in a blockchain-backed vault for tamper-proof record keeping.' },
  { q: 'How is my ownership legally secured?',
    a: 'Your fractional ownership is recorded in the LLP agreement and reflected in the MCA (Ministry of Corporate Affairs) filings. A tri-party deed among the LLP, trustee and you ensures enforceable rights to rental income, capital appreciation and exit proceeds.' },
  { q: 'What are the exit options and timelines?',
    a: 'After a 12-month lock-in, you may:',
    list: [
      'List your fraction on our secondary market for peer-to-peer sale, typically transacted within 5–10 business days.',
      'Opt for our buy-back window held every quarter at a NAV-based price discovered by an independent valuer.',
      'Hold until asset divestment (target 5–7 years) and receive proportional sale proceeds.',
    ] },
  { q: 'How are taxes handled on rental income and capital gains?',
    a: 'Rental income is distributed after withholding tax under applicable DTAA provisions. Capital gains on exit are classified as short-term or long-term based on holding period; we provide a detailed Form 64 and CA-certified statement every March to simplify your tax filing.' },
]

export const BUILT_FOR = {
  title: 'Built for Next-Generation Real-Estate Investors',
  p1: 'We combine deep asset expertise with cutting-edge technology to unlock institutional-grade commercial real-estate opportunities for every investor.',
  p2: 'Our AI-powered underwriting engine, transparent reporting and fractional ownership model deliver superior risk-adjusted returns from day one.',
  button: 'For More Details',
}

export const NEWSLETTER = {
  label: 'Newsletter',
  title: 'Get Exclusive CRE Investment Opportunities First',
  text: 'Join 10,000+ investors who receive early-bird access to high-yield properties, market insights and invite-only webinars. One-click unsubscribe at any time.',
  prompt: 'Subscribe to our newsletter to get the latest news.',
  placeholder: 'Your Email Address',
  button: 'Subscribe',
}

// ---------- ABOUT ----------
export const ABOUT_PAGE = {
  crumb: 'About Us',
  title: 'Democratising Elite Real-Estate Investing',
  who: 'Who We Are',
  storyTitle: 'The Story Behind NexGen',
  intro: 'We exist to level the playing field, giving every accredited and retail investor friction-free access to institutional-grade commercial properties that generate resilient cash-flow and long-term capital appreciation.',
  visionTitle: 'From Vision to Venture',
  v1: 'Founded in 2023 by veterans of Blackstone, JLL and Silicon Valley fintech, NexGen was born from a single frustration: exceptional real-estate opportunities were locked behind million-dollar gates and opaque relationships. We merged decades of asset-management rigor with AI-driven underwriting to tear down those gates.',
  v2: 'Today our platform hosts tens of millions in assets under management, serves investors across five continents and has delivered an average IRR of 11.4%—all while maintaining zero defaults and 100% on-time distributions.',
  button: 'Contact Us',
  principlesTitle: 'Guiding Principles for Trust & Growth',
  principles: 'Integrity, innovation and relentless investor focus steer every decision at NexGen PropTech, embedding transparency, accountability and ethical governance into daily operations, nurturing sustainable growth, building resilient portfolios, cultivating long-term global partnerships, and ensuring each stakeholder thrives in an ever-evolving commercial real-estate landscape.',
  valuesTitle: 'Our Core Values',
  whyLabel: 'Why Investors Choose Us',
  whyTitle: 'Competitive Edge That Delivers Alpha',
  whyText: 'We combine rigorous underwriting, transparent data and seamless technology to unlock superior risk-adjusted returns and sustained wealth creation for every discerning real-estate investor worldwide.',
}

export const VALUES = [
  { title: 'Radical Transparency', text: 'We disclose every lease, valuation model and cash-flow forecast in real time so investors evaluate risks and rewards with complete clarity.' },
  { title: 'Data Mastery', text: 'Our AI ingests millions of global data points daily, pricing risk precisely and uncovering opportunities that consistently outperform traditional benchmarks.' },
  { title: 'Investor First', text: 'We disclose every lease, valuation model and cash-flow forecast in real time so investors evaluate risks and rewards with complete clarity.' },
  { title: 'Global Reach', text: 'We curate pre-leased assets across gateway cities worldwide, providing currency diversification and stable cash-flows resilient to regional market volatility.' },
  { title: 'Sustainable Growth', text: 'Every asset undergoes rigorous ESG scoring, ensuring green-certified buildings deliver higher rental escalations and future-proof capital appreciation for investors.' },
  { title: 'Continuous Innovation', text: 'Quarterly platform enhancements introduce faster onboarding, deeper analytics and seamless exits, keeping investors ahead in an evolving market landscape.' },
]

export const EDGE_POINTS = [
  'Curated pre-leased Grade-A assets with average 9% entry cap rates',
  'AI-powered underwriting reducing due-diligence time by 70%',
  'Fractional ownership starting at $30k, enabling true diversification',
  'Secondary marketplace providing liquidity within 5–10 business days',
  'Regulated structure with SEBI-registered trustees and independent escrow',
]

// ---------- FOOTER ----------
export const FOOTER = {
  tagline: 'NexGen PropTech Unlocking institutional-grade real estate through AI, transparency, and fractional ownership.',
  copyright: 'All Rights Reserved.',
  year: 2026,
  company: 'NexGen Proptech',
  poweredBy: { label: 'pulsedigimedia.com', url: 'https://pulsedigimedia.com' },
  toTop: 'TO TOP',
  place: 'Singapore',
  email: 'contact@nexgenproptech.com',
}

// ---------- PROJECTS ----------
export const PROJECTS = {
  badge: 'Curated CRE Opportunities Landing Soon',
  title: 'Future-Ready Deal Pipeline',
  text: 'Our data science team and on-ground acquisition partners are underwriting Grade-A offices, logistics parks and mixed-use assets across key metros. First listings go live next quarter.',
  cards: [
    { photo: 'towers', title: 'Grade-A Offices', text: 'Prime CBD towers with 7–9 yr leases to Fortune 500 tenants.' },
    { photo: 'warehouse', title: 'Logistics Parks', text: 'E-commerce-driven warehouses near expressways offering 8% cap rates.' },
    { photo: 'crane', title: 'Mixed-Use Assets', text: 'Office-plus-retail hubs in growth corridors for diversified cash-flows.' },
  ],
  expectLabel: 'What to Expect',
  expectTitle: 'Pre-Leased Excellence, Delivered Transparently',
  expectText: 'Each upcoming project will feature detailed OM packages, AI-powered yield forecasts, virtual tours and independent valuation reports. Investors can reserve fractions starting at $30k.',
  expectList: [
    'Live IRR & cash-flow calculators for every asset',
    '360° virtual site tours and drone walkthroughs',
    'Third-party legal, technical and ESG due-diligence summaries',
    'Fractional ownership with same-day digital agreements',
    'Secondary-market liquidity window accessible from day one',
  ],
  stayLabel: 'Stay Updated',
  stayText: 'Join the priority waitlist; receive instant alerts the moment our next pre-leased asset is published.',
  stayButton: 'For More Details',
}

// ---------- CONTACT ----------
export const CONTACT = {
  label: 'CONTACT',
  title: 'Get Consultation',
  text: 'Reach our investment specialists for tailored guidance, platform demos or partnership opportunities. We respond within one business day, ensuring swift, expert assistance.',
  email: 'contact@nexgenproptech.com',
  place: 'Singapore',
  fields: { name: 'Full Name', email: 'Email', message: 'Message' },
  send: 'Send a message',
}
