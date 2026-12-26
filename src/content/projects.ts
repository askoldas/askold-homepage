import type { Project, ProjectImage } from "@/types/project";

export interface CaseGalleryImage extends ProjectImage { caption?: string }
export interface EvidenceMetric { label: string; current: string; previous: string }
export interface AnalyticsEvidence { title: string; image?: ProjectImage; caption?: string; period?: string; capturedOn?: string; metrics?: readonly EvidenceMetric[] }
export interface CaseSection { title: string; paragraphs: readonly string[]; image?: ProjectImage; gallery?: readonly CaseGalleryImage[]; analyticsEvidence?: readonly AnalyticsEvidence[] }
export interface CaseProject extends Project { industry: string; scope: string; introduction: string; sections: readonly CaseSection[]; cover: ProjectImage; caseHero?: ProjectImage; introPlacement?: "hero" | "after-overview" | number; introVideo?: { src: string; poster: string; logo: string; width: number; height: number } }
export const ilabSearchEvidence = {
  title: "Search Console year-over-year comparison",
  image: { src: "/media/evidence/ilab-search-console-october-comparison.jpg", alt: "Search Console report comparing clicks, impressions, click-through rate and average position for October 2026 and October 2025", width: 1030, height: 233 },
  caption: "Owner-provided Search Console report: 1.68K versus 1.07K clicks, 30K versus 21.3K impressions, 5.6% versus 5% click-through rate, and average position 4.7 versus 8.6.",
  period: "1–31 October 2026 compared with 1–31 October 2025.",
  metrics: [
    { label: "Total clicks", current: "1.68K", previous: "vs 1.07K (Oct 2025)" },
    { label: "Impressions", current: "30K", previous: "vs 21.3K (Oct 2025)" },
    { label: "Average CTR", current: "5.6%", previous: "vs 5.0% (Oct 2025)" },
    { label: "Average position", current: "4.7", previous: "vs 8.6 (Oct 2025)" },
  ],
} satisfies AnalyticsEvidence;
export const ilabTrafficEvidence = {
  title: "Traffic over time",
  image: { src: "/media/evidence/ilab-analytics-overview.jpg", alt: "Analytics overview showing 22K active users, 71K views and 21K engaged sessions with a comparison chart", width: 1010, height: 535 },
  caption: "Owner-provided Analytics overview: 22K active users (+270.6%), 71K views (+337.1%) and 21K engaged sessions (+268.9%). No channel filter is identified.",
  period: "“This year (1 January–today)” compared with “Previous period”; the exact year and cutoff are not shown.",
  metrics: [
    { label: "Active users", current: "22K", previous: "+270.6% vs previous period" },
    { label: "Views", current: "71K", previous: "+337.1% vs previous period" },
    { label: "Engaged sessions", current: "21K", previous: "+268.9% vs previous period" },
  ],
} satisfies AnalyticsEvidence;
export const ilabWebVitalsEvidence = {
  title: "Mobile Lighthouse & PageSpeed audit",
  image: { src: "/media/evidence/ilab-pagespeed-mobile.webp", alt: "Mobile PageSpeed Insights audit for iLab iPhone repair page showing 96 Performance, 97 Accessibility, 100 Best Practices, 100 SEO and 3/3 Agentic browsing", width: 1024, height: 627 },
  caption: "Mobile PageSpeed Insights audit on /iphone-remonts: 96 Performance, 97 Accessibility, 100 Best Practices, 100 SEO, and 3/3 Agentic browsing.",
  metrics: [
    { label: "Performance", current: "96", previous: "Mobile audit (out of 100)" },
    { label: "Accessibility", current: "97", previous: "Mobile audit (out of 100)" },
    { label: "Best Practices", current: "100", previous: "Mobile audit (out of 100)" },
    { label: "SEO & Agentic", current: "100", previous: "Plus 3/3 Agentic browsing" },
  ],
} satisfies AnalyticsEvidence;
export const ilabAhrefsEvidence = {
  title: "Ahrefs site health & AI discoverability",
  image: { src: "/media/evidence/ilab-ahrefs-audit.webp", alt: "Ahrefs Site Audit showing a 99 Excellent Health Score and an 89 Good AI Discoverability Score with 100 Bot access", width: 1024, height: 394 },
  caption: "Ahrefs Site Audit: 99 Health Score (Excellent) across internal URLs and 89 AI Discoverability Score (Good) with 100 bot access.",
  metrics: [
    { label: "Site health", current: "99", previous: "Excellent (Ahrefs Site Audit)" },
    { label: "AI discoverability", current: "89", previous: "Good (Beta score)" },
    { label: "Bot access", current: "100", previous: "Indexable by AI search crawlers" },
  ],
} satisfies AnalyticsEvidence;
const desktop = (name: string, alt: string): ProjectImage => ({ src: `/media/work/${name}.webp`, alt, width: 1440, height: 1000 });
const mobile = (name: string, alt: string): ProjectImage => ({ src: `/media/work/${name}.webp`, alt, width: 780, height: 1688 });
export const projects: readonly CaseProject[] = [
  {
    id: "ilab", slug: "ilab", title: "iLab", industry: "Device repair & repair parts", scope: "Design engineering, service architecture, custom e-commerce & admin panel",
    role: "Lead Design Engineer", year: "2025–2026",
    stack: ["React", "Firestore", "Custom e-commerce", "Custom admin", "Technical SEO"],
    workOrder: 1, presentationMode: "systems",
    categories: ["custom-development", "business-websites", "ecommerce"],
    summary: "A bilingual repair service platform and a dedicated custom e-commerce parts store, built in React with a custom admin panel powered by Firestore.",
    introduction: "A repair customer needs clear diagnostics, transparent pricing and a direct path to a service center. A parts buyer, whether retail or wholesale, needs exact device, model and SKU compatibility. Built and refined over a year of collaboration, the project separates these two journeys across ilab.lv for repair services and shop.ilab.lv for repair parts, connected by one custom React and Firestore foundation.",
    disciplines: ["design", "development", "ecommerce", "seo"], websiteUrl: "https://ilab.lv",
    links: [
      { label: "Visit ilab.lv", href: "https://ilab.lv" },
      { label: "Visit shop.ilab.lv", href: "https://shop.ilab.lv" },
    ],
    cover: desktop("ilab-desktop", "iLab repair website with device navigation and a prominent repair inquiry action"),
    evidence: [
      { title: "Public service website", source: "https://ilab.lv", verifiedOn: "2026-12-25", note: "Public interface observations and live captures; private Firestore admin and customer data excluded." },
      { title: "Dedicated repair-parts storefront", source: "https://shop.ilab.lv", verifiedOn: "2026-12-25", note: "Custom e-commerce storefront moving to the dedicated shop.ilab.lv subdomain." },
    ],
    evidenceNote: "Public interface captures: November–December 2026. PageSpeed Insights, Ahrefs, Analytics and Search Console reports were supplied by the project owner. Private administration and customer data are excluded.",
    sections: [
      { title: "Two platforms, one engineering system", paragraphs: ["iLab serves two distinct audiences with very different mental models. Repair customers often arrive with a symptom rather than a technical repair name, while parts buyers and partner technicians need exact model matching, stock status and SKU accuracy.", "Rather than forcing both workflows into a crowded template, the platform separates the repair service website (ilab.lv) from the custom parts e-commerce storefront (shop.ilab.lv). Both run on React with a custom admin panel driven by a Firestore database, allowing the team to manage repair pricing, service content, catalog compatibility and inquiries from one place."] },
      { title: "Service breadth, built for precision", paragraphs: ["The service website organizes repair capabilities across Apple and Android devices, laptops, Dyson equipment and cameras. Dark high-contrast surfaces, technical macro imagery, a numbered section rail and a persistent depth ruler reinforce precision engineering rather than generic local repair templates.", "Clear hierarchy keeps service scope, warranty expectations and Riga service-center locations (Domina Shopping and Spice Life) visible without cluttering the route to booking a repair."], image: desktop("ilab-services-grid", "iLab Dyson and camera repair showcase with disassembled device photography and precision navigation rails") },
      { title: "From device to transparent pricing", paragraphs: ["Each device family branches into model-specific repair hubs and targeted service pages, such as iPhone screen, battery, camera and charging-port replacements, connected to live pricing tables maintained through the custom admin panel.", "Visitors can move cleanly from a general device question to exact repair pricing and a direct booking action, without hitting dead ends or fragmented pages."], gallery: [{ src: "/media/work/ilab-service.webp", alt: "iLab iPhone repair hub page with service overview and model navigation", width: 1440, height: 1000, caption: "Dedicated iPhone repair hub" }, { src: "/media/work/ilab-pricing-table.webp", alt: "iLab structured repair pricing table across iPhone, Samsung, iPad and MacBook models", width: 1440, height: 1000, caption: "Live repair pricing matrix managed through the custom admin" }] },
      { title: "Designed around the next decision on mobile", paragraphs: ["Most urgent repair searches happen on a phone, often on a cracked screen. On mobile viewports, the layout condenses into a calm single-column hierarchy with immediate trust signals, Riga locations and a fixed bottom bar for calling or booking.", "Generous spacing and concise labels keep detailed repair options readable without overwhelming smaller screens."], image: mobile("ilab-mobile", "Actual mobile iLab repair homepage with device service navigation and fixed inquiry bar") },
      { title: "A dedicated parts store on shop.ilab.lv", paragraphs: ["Moving the custom e-commerce storefront to shop.ilab.lv gives parts commerce its own clear identity and domain focus. Where the service site uses a dark precision palette, the shop shifts intentionally to a bright, clinical light surface optimized for scanning component photography, pricing and technical specs.", "Built as a custom e-commerce system rather than an off-the-shelf theme, it supports both retail buyers and wholesale B2B partners, covering 3-hour Riga delivery, Omniva shipping across Latvia and a shared top-bar switcher back to repair services."], image: desktop("ilab-shop", "iLab Shop light-mode repair-parts storefront with B2B wholesale options and delivery highlights") },
      { title: "Guided device-to-part compatibility", paragraphs: ["Visually identical replacement parts often fit completely different hardware revisions. The shop introduces a guided Device → Model → Part finder paired with explicit SKU numbers and compatibility badges.", "When a component is out of stock or priced on request, a contextual Send Inquiry action keeps the exact SKU and model attached so technicians and retail buyers never have to start over."], image: desktop("ilab-shop-finder", "iLab parts finder with device, model and component category selection") },
      { title: "Technical SEO, performance & AI discoverability", paragraphs: ["Sustained search visibility comes from aligning site architecture with how people and crawlers actually navigate the offer. iLab pairs a deep service taxonomy with unique titles, canonical URLs, internal linking and explicit bilingual Latvian/Russian hreflang relationships (such as /iphone-remonts ↔ /ru/remont-iphone, with Latvian as default).", "Rich JSON-LD structured data defines the Organization, LocalBusiness locations, breadcrumbs, FAQs, services and offers. Mobile-first performance optimization and clean technical architecture hold up across both traditional search and AI search crawlers: 96 Performance, 97 Accessibility, 100 Best Practices, 100 SEO, 3/3 Agentic browsing, a 99 Ahrefs Health Score and an 89 AI Discoverability Score."], analyticsEvidence: [ilabWebVitalsEvidence, ilabAhrefsEvidence] },
      { title: "Measured search & traffic growth", paragraphs: ["Technical foundations matter most when paired with ongoing iteration. Across the year of collaboration, continuous improvements to service pages, internal links, metadata and mobile conversion paths translated into stronger organic visibility.", "Owner-supplied Analytics and Search Console reports show consistent year-over-year gains across active users, engaged sessions, search impressions, clicks and average ranking position."], analyticsEvidence: [ilabTrafficEvidence, ilabSearchEvidence] },
    ],
  },
  {
    id: "infoman", slug: "infoman", title: "Info Man", industry: "Public data & civic analytics", scope: "Brand identity, data architecture, automated pipelines & custom web platform",
    role: "Design Engineer", year: "2026",
    stack: ["ASP.NET Core", "Custom CSS & JS", "Automated data pipelines", "AI-assisted parsing", "PWA"],
    workOrder: 2, featuredInCarousel: true, presentationMode: "systems",
    categories: ["custom-development", "business-websites"],
    disciplines: ["design", "development", "seo"], websiteUrl: "https://infoman.lt",
    links: [
      { label: "Visit infoman.lt", href: "https://infoman.lt" },
      { label: "English version", href: "https://infoman.lt/en" },
    ],
    summary: "An automated Lithuanian public-data platform bringing daily prices, live energy rates and historical national statistics into one searchable interface.",
    introduction: "Public figures usually live across dozens of separate institutional portals. Info Man gathers automated daily updates, from Nord Pool electricity exchange rates and supermarket promotions to long-term national statistics since 1959, and presents them with clear sources and direct navigation.",
    cover: desktop("infoman-desktop", "Info Man Lithuanian public-data platform homepage with live macro ticker, search and daily metrics"),
    evidence: [{ title: "Public data platform", source: "https://infoman.lt", verifiedOn: "2026-12-25", note: "Public interface observations and live captures across Lithuanian, English and dark-mode views." }],
    evidenceNote: "Public interface captures: December 2026 across Lithuanian, English and dark-mode views.",
    sections: [
      { title: "Public numbers, organized for daily use", paragraphs: ["Info Man brings 35+ public-data sections together in a calm editorial interface designed for fast scanning. A live top ticker highlights key national indicators, while the opening screen pairs instant search with four daily figures: next-day electricity exchange pricing, active retail promotions, open funding calls and inflation.", "The platform supports dedicated Lithuanian and English routes (/en), light and dark themes, page bookmarking and installable PWA access so returning visitors can check daily figures without friction."], gallery: [{ src: "/media/work/infoman-dark.webp", alt: "Info Man dark-mode homepage in deep forest green with live macro ticker and daily tiles", width: 1440, height: 1000, caption: "Dark theme interface" }, { src: "/media/work/infoman-en.webp", alt: "Info Man full English localization showing Lithuania today, live exchange prices and offers", width: 1440, height: 1000, caption: "Full English localization (/en)" }] },
      { title: "Automated pipelines & AI-assisted parsing", paragraphs: ["Keeping dozens of public feeds and retail promotions accurate every morning requires reliable automation behind the interface. Scheduled ingestion pipelines pull external datasets and retail offers, using AI-assisted parsing to normalize inconsistent source formats into clean, comparable records.", "On the front end, server-rendered ASP.NET Core pages paired with lightweight modular JavaScript (sorting, filtering, search, saved topics and chart motion) keep dense data views fast and immediately legible without heavy client-side overhead."] },
      { title: "Live energy pricing at a glance", paragraphs: ["The electricity view tracks day-ahead Nord Pool exchange prices for Lithuania via Elering on an hourly basis. Visitors immediately see the cheapest three-hour window, daily average and hourly bar chart alongside plain-language context distinguishing wholesale exchange rates from final utility bills."], image: desktop("infoman-elektra", "Info Man day-ahead Nord Pool electricity exchange price chart for Lithuania") },
      { title: "Comparing everyday retail offers", paragraphs: ["The retail promotions section collects daily flyers from six Lithuanian supermarket chains (Maxima, Rimi, Iki, Lidl, Norfa and Aibė) into one filterable index. Unit-price highlights surface the lowest prices for everyday staples, with search, store counts, category tabs and a filter for non-loyalty deals."], image: desktop("infoman-akcijos", "Info Man supermarket promotions aggregator across six Lithuanian retail chains") },
      { title: "Long-term national context", paragraphs: ["Beyond daily prices, Lietuva skaičiais organizes demographic, economic and societal datasets from Eurostat, the ECB, Statistics Lithuania, Sodra, Regitra and other official sources. Each indicator pairs the latest figure and trend with a dedicated historical series and explicit source links."], gallery: [{ src: "/media/work/infoman-skaiciai.webp", alt: "Info Man Lithuania in numbers statistics overview with demographic indicators and source links", width: 1440, height: 1000, caption: "Lithuania in numbers directory" }, { src: "/media/work/infoman-history.webp", alt: "Info Man historical Lithuanian population line chart from 1959 to 2026", width: 1440, height: 1000, caption: "Historical population trend (1959–2026)" }] },
      { title: "Readable data on smaller screens", paragraphs: ["On mobile, the dense multi-source platform simplifies into a clear vertical rhythm: live macro ticker, instant search, quick language and theme controls, and two-column daily summary tiles that stay legible with a thumb."], image: mobile("infoman-mobile", "Info Man mobile homepage showing live data ticker, search and daily summary metrics") },
    ],
  },
  {
    id: "dakiflis", slug: "dakiflis", title: "DAKIFLIS", industry: "Specialist tiling & renovation", scope: "Brand identity, business cards & bilingual architectural website",
    role: "Design Engineer & Brand Designer", year: "2026",
    stack: ["Next.js", "React", "TypeScript", "Bilingual NO/EN", "Brand & Print"],
    workOrder: 3, featuredInCarousel: true, presentationMode: "identity",
    categories: ["brand-identity", "business-websites", "custom-development"],
    disciplines: ["design", "development"], websiteUrl: "https://dakiflis.no",
    links: [
      { label: "Visit dakiflis.no", href: "https://dakiflis.no" },
      { label: "English version", href: "https://dakiflis.no/en" },
    ],
    summary: "Brand identity, print collateral and a bilingual Norwegian/English website for an architectural tiling and renovation specialist in Oslo.",
    introduction: "Specialist tiling lives in alignment, mitered corners and disciplined preparation. DAKIFLIS needed a visual identity, print stationery and a bilingual Next.js website in Norwegian and English that reflect the same architectural precision.",
    cover: desktop("dakiflis-desktop", "DAKIFLIS Norwegian specialist tiling website hero with monochrome architectural stonework"),
    evidence: [{ title: "Public website and print business card artwork", source: "https://dakiflis.no", verifiedOn: "2026-12-25", note: "Public bilingual interface captures alongside brand identity and print business card designs." }],
    evidenceNote: "Public bilingual interface captures (December 2026) alongside original brand identity and print business card artwork.",
    sections: [
      { title: "A mark built from tile geometry", paragraphs: ["The identity centers on a segmented geometric cube monogram forming an architectural D, paired with a two-weight DAKIFLIS wordmark and the subtitle Spesialistflis & Renovering.", "That same structural language carries directly into print: thick matte business cards split diagonally between warm stone and deep charcoal, accented with fine geometric wireframe lines from the mark and clear Norwegian contact details."], gallery: [{ src: "/media/work/dakiflis-logo-showcase.webp", alt: "DAKIFLIS logo and Spesialistflis & Renovering subtitle debossed on honed warm limestone tile", width: 1248, height: 832, caption: "Logo showcase on honed architectural limestone" }, { src: "/media/work/dakiflis-business-cards.webp", alt: "DAKIFLIS matte diagonal black and stone-white printed business cards stacked on dark basalt slate", width: 1248, height: 832, caption: "Printed business cards" }] },
      { title: "Four disciplines, one technical standard", paragraphs: ["The website structures the company's work into four clear disciplines: industrial and commercial tiling, residential floors and walls, bespoke architectural and design tile work (such as herringbone and 45° mitered basalt edges), and full wet-room bathroom renovations.", "Built with Next.js App Router across dedicated Norwegian (/) and English (/en) routes, the subtle architectural tile grid from the brand stationery carries directly into the web canvas alongside monochrome photography and concise technical copy."], image: desktop("dakiflis-services", "DAKIFLIS services section presenting four specialist tiling disciplines") },
      { title: "Filterable project presentation", paragraphs: ["Selected projects and contractor references are organized with discipline filters (commercial, residential, specialist design and bathroom renovation), pairing large-format stone photography with exact tile dimensions and material specifications."], image: desktop("dakiflis-projects", "DAKIFLIS filterable selected projects and contractor references") },
      { title: "A direct path to a project estimate", paragraphs: ["The closing inquiry band shifts to a deep charcoal architectural surface, placing the Oslo and Akershus service area, direct phone and email beside a focused inquiry form tailored by project type."], image: desktop("dakiflis-contact", "DAKIFLIS dark architectural contact section and project inquiry form") },
      { title: "Architectural clarity on mobile", paragraphs: ["On smaller viewports, the Norwegian/English switcher, primary inquiry action, four service shortcuts and monochrome stonework photography remain cleanly framed without clutter."], image: mobile("dakiflis-mobile", "DAKIFLIS mobile homepage showing headline, bilingual switcher and architectural photography") },
    ],
  },
  {
    id: "frio-estrella", slug: "frio-estrella", title: "FRIO ESTRELLA", industry: "Air conditioning & ventilation", scope: "Multilingual service website, interactive estimate calculator & AI assistant",
    role: "Design & Development", year: "2026",
    stack: ["Next.js", "React", "Interactive calculator", "AI assistant", "5 languages"],
    disciplines: ["design", "development"], websiteUrl: "https://frioestrella.com",
    workOrder: 5, featuredInCarousel: true, presentationMode: "business",
    categories: ["custom-development", "business-websites"],
    summary: "A five-language Next.js service platform for a multi-regional HVAC company operating across Spain, Latvia and Germany, pairing an interactive price estimator with an AI consultant.",
    introduction: "Air conditioning is a considered purchase, especially across multiple climates and regions. Built in Next.js for a multi-regional HVAC business operating in Spain, Latvia and Germany, FRIO ESTRELLA pairs five-language service clarity (LV, ES, RU, EN, DE) with an interactive estimate calculator and a live AI consultant.",
    cover: desktop("frio-desktop", "FRIO ESTRELLA multi-regional air-conditioning website with five-language navigation and quote actions"),
    evidenceNote: "Public interface captures across Latvian and English localizations, including the interactive price calculator and live Estrella AI consultant.",
    sections: [
      { title: "One structure across three countries & five languages", paragraphs: ["Operating across Spain, Latvia and Germany means serving residential and commercial clients in five languages (Latvian, Spanish, Russian, English and German). The website organizes installation, maintenance, repair and ventilation clearly so visitors can identify the right service before requesting a consultation.", "Prominent warranty details, response timeframes and direct contact actions stay visible across every locale without cluttering the interface."] },
      { title: "An interactive estimate that starts a better conversation", paragraphs: ["The custom calculator lets visitors select service type, room area (10 to 300 m²), equipment tier (Economy, Standard, Premium across brands like Gree, Samsung, LG, Daikin and Mitsubishi) and optional works to see an instant itemized range.", "By clearly framing the calculation as a non-binding estimate paired with a direct quote request, the tool qualifies inquiries before an on-site inspection rather than promising a fixed installation price."], image: desktop("frio-calculator", "FRIO ESTRELLA interactive air-conditioning estimate calculator showing itemized cost breakdown") },
      { title: "AI-assisted consultation with clear guardrails", paragraphs: ["An embedded AI consultant (Estrella) gives visitors an immediate conversational route for recurring questions about room sizing, maintenance intervals, regional coverage and approximate pricing.", "Starter prompts lower the barrier to asking, while explicit disclaimers and direct human contact paths keep expectations clear and hand off serious project inquiries smoothly."], image: desktop("frio-ai-assistant", "FRIO ESTRELLA English interface with the live Estrella AI consultant open showing starter prompts and pricing disclaimer") },
      { title: "A practical mobile path", paragraphs: ["On mobile viewports, language switching, primary quote actions, trust highlights and quick access to the AI assistant stay cleanly reachable with a thumb."], image: mobile("frio-mobile", "FRIO ESTRELLA website captured on a mobile viewport") },
    ],
  },
  {
    id: "latvir", slug: "latvir", title: "LATVIR", industry: "Funeral services", scope: "Bilingual service website & 24/7 AI assistant integration",
    role: "Design & Development", year: "2025",
    stack: ["React", "AI assistant integration", "Bilingual LV/RU"],
    disciplines: ["design", "development"], websiteUrl: "https://www.latvir.lv",
    workOrder: 10, presentationMode: "business",
    categories: ["business-websites"],
    summary: "A calm, bilingual React website for a funeral-services provider where clarity, immediate 24/7 telephone access and respectful AI-assisted guidance matter.",
    introduction: "Some websites are used during difficult moments. Built in React for LATVIR, this bilingual (Latvian and Russian) service site pairs quiet visual restraint with immediate 24/7 phone access, clear procedural information and an empathetic AI assistant for recurring practical questions.",
    cover: desktop("latvir-desktop", "LATVIR funeral-services website with prominent 24-hour telephone contact"),
    evidenceNote: "Public interface captures from latvir.lv, including the live 24/7 AI assistant.",
    sections: [
      { title: "Clarity at a sensitive moment", paragraphs: ["The website organizes funeral services, ceremony options, cremation, transport, a photo gallery and practical FAQs into a calm, uncluttered hierarchy. Prominent 24-hour telephone numbers stay immediately reachable so families never have to navigate complex forms before speaking with someone.", "Bilingual Latvian and Russian switching keeps the same quiet structure available to every visitor."] },
      { title: "24/7 AI-assisted guidance with privacy guardrails", paragraphs: ["An embedded AI assistant (LATVIR AI palīgs) answers urgent practical questions around the clock, from required documentation to cremation and transport procedures, alongside direct phone numbers for personal support.", "Clear starter prompts and an explicit reminder not to share sensitive medical or document details keep the interaction respectful and safe."], image: desktop("latvir-ai-assistant", "LATVIR live website with the 24/7 AI assistant open showing starter questions and privacy reminder") },
      { title: "Contact on a smaller screen", paragraphs: ["On mobile viewports, the layout keeps calm typography, bilingual switching, essential service guidance and direct click-to-call numbers immediately accessible."], image: mobile("latvir-mobile", "Actual mobile LATVIR service website and contact information") },
    ],
  },
  {
    id: "fixmobile", slug: "fixmobile", title: "FixMobile", industry: "Mobile devices & accessories", scope: "Brand identity, print & retail materials, custom e-commerce & admin panel",
    role: "Brand & Product Designer, Developer", year: "2023",
    stack: ["React", "Supabase", "Custom e-commerce", "Custom admin panel", "Brand & print"],
    disciplines: ["design", "development", "ecommerce"],
    workOrder: 8, presentationMode: "identity",
    categories: ["custom-development", "ecommerce", "brand-identity", "creative-marketing"],
    summary: "Complete brand redesign, retail and print collateral, and a custom React and Supabase online store with dedicated product and order administration.",
    introduction: "FixMobile brings physical retail branding and custom e-commerce engineering together. Starting from a full identity redesign, the project extended across billboards, shop displays, print collateral and a custom React and Supabase online store with its own admin panel.",
    cover: { src: "/media/work/fixmobile-overview.webp", alt: "FixMobile project presentation showing the website and visual identity", width: 1600, height: 1600 },
    caseHero: { src: "/media/work/fixmobile-logo-showcase.webp", alt: "FixMobile logo and brand identity presentation", width: 768, height: 512 },
    sections: [
      { title: "An identity, redesigned", paragraphs: ["The project began with a full brand identity refresh, introducing a sharper mark and a unified visual system built to hold up across storefronts, print and digital interfaces."], gallery: [{ src: "/media/work/fixmobile-logo-before.webp", alt: "FixMobile logo before the redesign", width: 758, height: 350, caption: "Before" }, { src: "/media/work/fixmobile-logo-after.webp", alt: "Redesigned FixMobile logo", width: 758, height: 350, caption: "After" }] },
      { title: "A brand beyond the screen", paragraphs: ["Outdoor billboards and indoor retail displays carried the new identity into physical spaces, maintaining consistent visual hierarchy from street scale to point of sale."], gallery: [{ src: "/media/work/fixmobile-campaign.webp", alt: "FixMobile billboard and campaign presentation", width: 1600, height: 1000, caption: "Campaign and billboard presentation" }, { src: "/media/work/fixmobile-shop-display.webp", alt: "FixMobile branded indoor shop display", width: 960, height: 960, caption: "Indoor shop display" }] },
      { title: "Everyday brand applications", paragraphs: ["Print business cards and branded team apparel extended the identity across everyday customer touchpoints."], gallery: [{ src: "/media/work/fixmobile-business-cards.webp", alt: "FixMobile business card designs", width: 1338, height: 1338, caption: "Business cards" }, { src: "/media/work/fixmobile-jersey.webp", alt: "FixMobile branding applied to a football jersey", width: 525, height: 525, caption: "Branded jersey presentation" }] },
      { title: "Custom React & Supabase storefront", paragraphs: ["The online store was engineered with React and Supabase, backed by a custom administration panel for managing products, inventory details and incoming orders.", "Structured product data and tailored imagery keep the storefront aligned with the physical brand."], image: { src: "/media/work/fixmobile-overview.webp", alt: "FixMobile website and visual identity overview", width: 1600, height: 1600 } },
      { title: "Make the product the focus", paragraphs: ["Dedicated product pages pair clear device specifications with clean photography so visitors can evaluate items and complete purchases with confidence."], image: { src: "/media/work/fixmobile-product.webp", alt: "FixMobile product-page interface design", width: 1600, height: 608 } },
    ],
  },
  {
    id: "seoquill", slug: "seoquill", title: "SeoQuill", industry: "Content services", scope: "Brand identity, product design, complex ordering system & custom admin panel",
    role: "Product Designer & Developer", year: "2024",
    stack: ["React", "Supabase", "Custom ordering system", "Custom admin panel", "Brand identity"],
    disciplines: ["design", "development"],
    workOrder: 9, presentationMode: "business",
    categories: ["custom-development", "brand-identity"],
    summary: "Brand identity and a React and Supabase content-services platform with a multi-step ordering engine and custom admin panel.",
    introduction: "Commissioning SEO content involves dozens of variables, from word count and tone to keywords and structural briefs. Built with React and Supabase, SeoQuill connects a distinct brand identity with a complex custom ordering system and an internal admin panel for managing client requests.",
    cover: { src: "/media/work/seoquill-cover.webp", alt: "SeoQuill content-services homepage design", width: 600, height: 500 },
    sections: [
      { title: "Brand identity & clear service framing", paragraphs: ["The visual identity, wordmark and core product pages establish the value of the service before introducing the order flow, giving clients clear context on deliverables and quality standards."], image: { src: "/media/work/seoquill-logo.webp", alt: "SeoQuill logo and visual identity presentation", width: 1024, height: 1024 } },
      { title: "A complex ordering workflow made clear", paragraphs: ["At the core of the product is a custom React and Supabase ordering interface that turns detailed content specifications into structured, actionable briefs.", "On the operational side, a dedicated custom admin panel lets the team review incoming orders, track production states and manage deliverables without relying on scattered emails or spreadsheets."], image: { src: "/media/work/seoquill-order.webp", alt: "SeoQuill custom content-ordering system interface", width: 1600, height: 2436 } },
      { title: "One cohesive product journey", paragraphs: ["From landing page to order submission, typography, color hierarchy and form controls belong to one consistent product system."], image: { src: "/media/work/seoquill-overview.webp", alt: "Full SeoQuill homepage design", width: 600, height: 2314 } },
    ],
  },
  {
    id: "masterbean", slug: "masterbean", title: "MasterBean", industry: "Coffee roasting", scope: "Brand identity, packaging design & WooCommerce online store",
    role: "Brand & Web Designer", year: "2024",
    stack: ["WordPress", "WooCommerce", "Brand identity", "Packaging design", "E-commerce"],
    disciplines: ["design", "development", "ecommerce"],
    workOrder: 7, featuredInCarousel: true, presentationMode: "identity",
    categories: ["ecommerce", "brand-identity", "creative-marketing"],
    summary: "A specialty coffee brand unified across its logo, burlap and bag packaging, and WooCommerce online store.",
    introduction: "MasterBean connects the physical craft of roasted coffee with online commerce. The engagement spanned a full brand identity, tactile packaging design and a custom WooCommerce storefront built on WordPress.",
    cover: { src: "/media/work/masterbean-cover.webp", alt: "MasterBean coffee website and WooCommerce shop presentation", width: 1039, height: 780 },
    introVideo: { src: "/media/projects/masterbean-intro.mp4", poster: "/media/projects/masterbean-intro-poster.webp", logo: "/media/projects/masterbean-logo.svg", width: 854, height: 480 },
    introPlacement: "hero",
    sections: [
      { title: "A recognizable coffee brand", paragraphs: ["The identity combines a custom cup-and-bean emblem with warm, tactile typography designed to feel authentic on kraft paper, burlap sacks and retail bags before a customer ever reaches the website."], gallery: [{ src: "/media/work/masterbean-logo.webp", alt: "MasterBean embossed coffee identity and logo presentation", width: 768, height: 512, caption: "Coffee identity and emblem" }, { src: "/media/work/masterbean-bags.webp", alt: "MasterBean printed burlap coffee sack designs", width: 1536, height: 1024, caption: "Burlap sack applications" }] },
      { title: "From packaging to the online store", paragraphs: ["The WordPress and WooCommerce storefront carries the same warm editorial tone into product discovery, blend details, wholesale supply inquiries and cart checkout."], image: { src: "/media/work/masterbean-overview.webp", alt: "Complete MasterBean WooCommerce website design", width: 1039, height: 2441 } },
      { title: "One identity across physical & digital formats", paragraphs: ["Every blend pouch was designed to stand out on a shelf while remaining immediately legible inside the online catalog, tying packaging and e-commerce into one brand experience."], image: { src: "/media/work/masterbean-packages.webp", alt: "MasterBean retail coffee bag packaging series", width: 1536, height: 1024 } },
    ],
  },
  {
    id: "rubinrub", slug: "rubinrub", title: "RubinRub", industry: "Gourmet café", scope: "WordPress website, promotional visuals & custom operations and recipe-costing app",
    role: "Web Designer & Developer", year: "2024",
    stack: ["WordPress", "React", "Supabase", "Inventory & recipe costing", "Promotional design"],
    disciplines: ["design", "development"],
    workOrder: 6, featuredInCarousel: true, presentationMode: "business",
    categories: ["custom-development", "business-websites", "creative-marketing"],
    summary: "A gourmet café WordPress website, promotional visuals and a custom React and Supabase back-office app for inventory, automated dish costing and profit tracking.",
    introduction: "RubinRub already had an established café identity. I carried that character into a WordPress website and promotional visuals, then built a custom React and Supabase internal operations application covering ingredient purchases, live stock levels, automated dish costing, menu building, sales and profit-and-loss tracking.",
    cover: { src: "/media/work/rubinrub-cover.webp", alt: "Original RubinRub gourmet café website design", width: 1200, height: 1321 },
    introVideo: { src: "/media/projects/rubinrub-intro.mp4", poster: "/media/projects/rubinrub-intro-poster.webp", logo: "/media/projects/rubinrub-logo.svg", width: 854, height: 480 },
    introPlacement: 0,
    sections: [
      { title: "Build on an established identity", paragraphs: ["The public WordPress website translates RubinRub's existing café character into dark, moody surfaces, warm gold ornament and rich food photography, keeping the digital experience true to the physical space.", "Layout, typography and imagery highlight the chef's story, house-baked specialties and seasonal dishes without losing clarity."], gallery: [{ src: "/media/archive/rubinrub/678517b4a3d73a68e009cd1e.webp", alt: "RubinRub food and drinks presentation with a branded coffee cup", width: 1200, height: 675, caption: "Food and drinks presentation" }, { src: "/media/archive/rubinrub/interior.webp", alt: "RubinRub cafe interior and floral wall", width: 800, height: 1013, caption: "Cafe interior" }] },
      { title: "Give each part of the visit context", paragraphs: ["Dedicated reservation and menu layouts guide guests from discovering specialties to booking a table, keeping practical information cleanly integrated inside the same visual language."], image: { src: "/media/work/rubinrub-booking.webp", alt: "Original RubinRub booking interface design from the project archive", width: 960, height: 688 } },
      { title: "A consistent promotional presence", paragraphs: ["Custom visuals for menus, social media and seasonal promotions extended the café identity beyond the website so physical and digital touchpoints felt cohesive."], image: { src: "/media/work/rubinrub-menu.webp", alt: "RubinRub menu presentation from the original project archive", width: 1200, height: 1312 } },
      { title: "Custom café operations & recipe-costing app", paragraphs: ["Beyond the public site, I built a custom internal back-office application with React and Supabase tailored to how the café runs day to day. Its modules cover Overview, Sales, Expenses, Purchases, Dishes, Set Lunches and Ingredients.", "When purchases and ingredients are entered, the system updates product stock, automatically calculates dish costs as recipes and menus are composed, and tracks daily sales, expenses, profit and losses in one place."], gallery: [{ src: "/media/work/rubinrub-dashboard-dishes.jpg", alt: "RubinRub React and Supabase back-office app showing categorized dishes, menu pricing and sidebar modules", width: 1600, height: 955, caption: "Dishes, pricing and back-office modules" }, { src: "/media/work/rubinrub-dashboard-login.jpg", alt: "RubinRub internal operations app sign-in screen powered by Supabase authentication", width: 1600, height: 723, caption: "Authenticated staff portal" }] },
    ],
  },
  {
    id: "btx-outlet", slug: "btx-outlet", title: "BTX Outlet", industry: "Clothing retail & wholesale", scope: "Brand redesign, commercial campaigns, product photography & WooCommerce store",
    role: "Brand & Web Designer, Developer", year: "2020",
    stack: ["WordPress", "WooCommerce", "Brand identity", "Commercial materials", "Product photography"],
    disciplines: ["design", "development", "ecommerce"],
    workOrder: 12, presentationMode: "identity", coverPosition: "center",
    categories: ["ecommerce", "brand-identity", "creative-marketing"],
    summary: "A refreshed retail identity, seasonal commercial campaigns, original product photography and a WordPress WooCommerce storefront.",
    introduction: "BTX Outlet connects clothing retail and wholesale under one energetic visual direction. The engagement covered a full logo redesign, seasonal print and billboard campaigns, studio product photoshoots and a WordPress WooCommerce online store.",
    cover: { src: "/media/archive/btx-outlet/billboard.webp", alt: "BTX Outlet seasonal retail billboard campaign presentation", width: 1200, height: 707 },
    caseHero: { src: "/media/archive/btx-outlet/black-friday.webp", alt: "BTX Outlet Black Friday campaign with dark ornamental imagery and pink balloons", width: 1200, height: 628 },
    introVideo: { src: "/media/projects/btx-outlet-intro.mp4", poster: "/media/projects/btx-outlet-intro-poster.webp", logo: "/media/projects/btx-outlet-logo.svg", width: 854, height: 480 },
    introPlacement: 0,
    sections: [
      { title: "A refreshed retail identity", paragraphs: ["The logo was redesigned alongside a consistent visual system for print, in-store signage and digital channels, giving both retail shoppers and wholesale buyers a stronger brand impression."], gallery: [{ src: "/media/work/btx-outlet-logo-before.webp", alt: "BTX Outlet logo before the identity redesign", width: 758, height: 350, caption: "Before" }, { src: "/media/work/btx-outlet-logo-after.webp", alt: "Redesigned BTX Outlet logo", width: 758, height: 350, caption: "After" }] },
      { title: "Campaigns at retail scale", paragraphs: ["Seasonal commercial materials spanned outdoor billboards, Black Friday promotions and in-store posters, tying high-impact retail offers back to the refreshed identity."], image: { src: "/media/archive/btx-outlet/billboard.webp", alt: "BTX Outlet billboard presentation", width: 1200, height: 707 }, gallery: [{ src: "/media/archive/btx-outlet/poster-left.webp", alt: "BTX Outlet seasonal campaign design", width: 400, height: 550, caption: "Seasonal campaign design" }, { src: "/media/archive/btx-outlet/poster-center.webp", alt: "BTX Outlet seasonal campaign poster", width: 400, height: 550, caption: "Seasonal campaign poster" }, { src: "/media/archive/btx-outlet/poster-right.webp", alt: "BTX Outlet seasonal promotional poster", width: 400, height: 550, caption: "Seasonal promotional poster" }] },
      { title: "Bring the products into the storefront", paragraphs: ["Built on WordPress and WooCommerce, the online store pairs clean category browsing and promotional banners with custom visual presentation tailored to fast-moving retail stock."], image: { src: "/media/work/btx-outlet-shop.webp", alt: "BTX Outlet WordPress and WooCommerce storefront design", width: 1425, height: 880 } },
      { title: "Photography as part of the interface", paragraphs: ["Original product photoshoots gave both the WooCommerce catalog and commercial campaigns consistent lighting, framing and visual credibility."], image: { src: "/media/work/btx-outlet-product.webp", alt: "BTX Outlet product presentation", width: 700, height: 580 } },
    ],
  },
  {
    id: "stefanel-riga", slug: "stefanel-riga", title: "Stefanel Riga", industry: "Fashion retail", scope: "Visual merchandising, retail display & marketing materials design",
    role: "Visual Merchandiser & Marketing Designer", year: "2018",
    stack: ["Visual merchandising", "Print & outdoor campaigns", "Retail graphic design"],
    disciplines: ["design"],
    workOrder: 13, presentationMode: "creative", coverPosition: "center",
    categories: ["creative-marketing"],
    summary: "In-store visual merchandising, outdoor advertising and print marketing design for a fashion retail brand in Riga.",
    introduction: "Stefanel Riga is purely physical retail and marketing design, with no web component. The work combined in-store visual merchandising, seasonal product displays and print and outdoor campaign materials shaped around an established Italian fashion identity.",
    cover: { src: "/media/work/stefanel-riga-cover.webp", alt: "Stefanel Riga fashion retail presentation", width: 1600, height: 1060 },
    introVideo: { src: "/media/projects/stefanel-riga-intro.mp4", poster: "/media/projects/stefanel-riga-intro-poster.webp", logo: "/media/projects/stefanel-riga-logo.svg", width: 854, height: 480 },
    introPlacement: 0,
    sections: [
      { title: "Design within a physical space", paragraphs: ["Managing in-store visual merchandising meant planning floor layouts, color groupings and seasonal displays around spatial balance and how shoppers move through a boutique."], image: { src: "/media/work/stefanel-riga-merchandising.webp", alt: "Stefanel Riga in-store visual merchandising", width: 1200, height: 891 } },
      { title: "Connect the store with its campaigns", paragraphs: ["Print collateral, seasonal lookbooks and outdoor city placements extended the store atmosphere into public campaigns while staying faithful to the global brand guidelines."], image: { src: "/media/work/stefanel-riga-print.webp", alt: "Stefanel Riga print and marketing design materials", width: 1200, height: 669 }, gallery: [{ src: "/media/archive/stefanel-riga/1.webp", alt: "Stefanel Riga outdoor campaign placement", width: 640, height: 960, caption: "Outdoor campaign placement" }, { src: "/media/archive/stefanel-riga/2.webp", alt: "Stefanel Riga outdoor advertising presentation", width: 960, height: 639, caption: "Outdoor advertising" }] },
    ],
  },
  {
    id: "numoscape", slug: "numoscape", title: "Numoscape", industry: "Numerology & personal reflection", scope: "Product design, custom deterministic engine, Supabase auth & Stripe payments",
    role: "Product & Design Engineer", year: "2025",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Custom deterministic engine", "Stripe"],
    disciplines: ["design", "development"], websiteUrl: "https://numoscape.com",
    links: [{ label: "Visit numoscape.com", href: "https://numoscape.com" }],
    workOrder: 4, featuredInCarousel: true, presentationMode: "systems",
    categories: ["custom-development"],
    summary: "A bilingual numerology web product built with Next.js, Supabase, a custom deterministic calculation engine and Stripe payments.",
    introduction: "Numoscape brings structured numerology calculations into a calm editorial product. Instead of generic single-page calculators, the platform connects a custom deterministic calculation engine, personal accounts and paid Stripe unlocks inside one cohesive Next.js and Supabase application.",
    cover: desktop("numoscape-desktop", "Numoscape homepage with warm editorial serif typography and a geometric gold numerology dial"),
    evidenceNote: "Interface captures from the live product build across English and Russian localizations.",
    sections: [
      { title: "A deterministic engine, shaped for calm reflection", paragraphs: ["Most numerology sites rely on crowded templates or vague outputs. Numoscape pairs warm neutral surfaces, fine gold geometry and disciplined serif typography with a custom deterministic engine that computes repeatable readings, forecasts and compatibility profiles directly from birth dates.", "Every route supports English and Russian localization (/en and /ru) while keeping the visual hierarchy quiet, readable and focused on personal reflection."] },
      { title: "From a birth date to a structured reading", paragraphs: ["Entering a birth date runs the deterministic engine immediately, calculating core indicators such as Life Path, Master Numbers (for example 33/6), Birthday Number and the Inner Development Line.", "Free summary cards establish immediate value and context before offering deeper sections on relationships, work and practical guidance."], image: desktop("numoscape-reading-result", "Numoscape calculated personal reading displaying Life Path 6, Master Number 33/6 and Birthday Number 6") },
      { title: "One system across specialized tools", paragraphs: ["Reading, Forecast, Year Map, Compatibility, Money Code, Lucky Number and Lucky Color live as distinct product routes inside one navigation structure. Compatibility lets visitors compare two birth dates across four relationship contexts (love, business partnership, adult and child, or friendship), while the 12-Month Guide maps annual phases and transition windows."], gallery: [{ src: "/media/work/numoscape-compatibility.webp", alt: "Numoscape two-date compatibility calculator with relationship context options", width: 1440, height: 1000, caption: "Two-date compatibility calculator" }, { src: "/media/work/numoscape-year-map.webp", alt: "Numoscape Personal 12-Month Numerology Guide interface", width: 1440, height: 1000, caption: "Personal 12-month numerology guide" }] },
      { title: "Supabase accounts & Stripe checkout", paragraphs: ["Paid full readings are powered by Stripe and tied directly to user accounts managed through Supabase authentication, supporting both email sign-in and Google login.", "Placing the product summary beside the account step before checkout ensures purchased readings unlock immediately and stay saved in the user's account across devices."], image: { src: "/media/work/numoscape-account-access.jpg", alt: "Numoscape account-before-payment panel showing a personal reading offer and Supabase sign-in options in Russian localization", width: 1527, height: 867 } },
      { title: "Editorial clarity on mobile", paragraphs: ["On mobile viewports, the typography scale, language switcher and primary actions adapt cleanly to a single column so visitors can start a birth-date reading or browse tools with minimal friction."], image: mobile("numoscape-mobile", "Numoscape mobile homepage showing editorial serif headline, language switcher and primary actions") },
    ],
  },
  {
    id: "dexicon", slug: "dexicon", title: "Dexicon", industry: "Business presentation", scope: "Branding & Next.js business website design",
    role: "Brand & Web Designer", year: "2025",
    stack: ["Next.js", "Brand identity", "Web design"],
    disciplines: ["design", "development"],
    workOrder: 11, presentationMode: "business",
    categories: ["business-websites", "brand-identity"],
    summary: "Brand direction and a focused Next.js business website with a clear company offer, structured operating model and blue-and-gold visual language.",
    introduction: "Dexicon needed a sharper corporate identity and a structured Next.js business presentation website. The design translates the company's offer into a confident opening statement, a clear breakdown of its operating model and direct contact paths.",
    cover: { src: "/media/work/dexicon-homepage-design.jpg", alt: "Dexicon business homepage design with dark blue backgrounds, gold accents and structured company information", width: 612, height: 1600 },
    sections: [
      { title: "Make the company offer easy to follow", paragraphs: ["The layout guides visitors from the central value proposition through the operating model, supporting capabilities and contact details. Clear typographic scale and paced sections keep dense corporate information readable."], image: { src: "/media/work/dexicon-homepage-design.jpg", alt: "Full uncropped Dexicon homepage design showing the opening offer, operating-model sections and contact footer", width: 612, height: 1600 } },
      { title: "A consistent blue-and-gold brand language", paragraphs: ["Deep blue surfaces, restrained gold accents and crisp line graphics establish a calm, executive brand identity carried directly into the Next.js front end."] },
    ],
  },
];
export const workProjects: readonly CaseProject[] = [...projects].sort((a, b) => a.workOrder - b.workOrder);
export const carouselProjects: readonly CaseProject[] = workProjects.filter(project => project.featuredInCarousel);
export function getProject(slug: string) { return projects.find(project => project.slug === slug); }
export function getRelatedProjects(currentId: string, limit = 4): readonly CaseProject[] {
  const current = projects.find(project => project.id === currentId);
  const others = workProjects.filter(project => project.id !== currentId);
  if (!current) return others.slice(0, limit);
  const currentSet = new Set(current.categories);
  return [...others].sort((a, b) => {
    const sharedA = a.categories.filter(cat => currentSet.has(cat)).length;
    const sharedB = b.categories.filter(cat => currentSet.has(cat)).length;
    return sharedB - sharedA || a.workOrder - b.workOrder;
  }).slice(0, limit);
}
export function getAdjacentProjects(currentId: string) {
  const index = workProjects.findIndex(project => project.id === currentId);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: workProjects[(index - 1 + workProjects.length) % workProjects.length],
    next: workProjects[(index + 1) % workProjects.length],
  };
}
