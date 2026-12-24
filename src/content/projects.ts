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
  caption: "Owner-provided Analytics overview: 22K active users, 71K views and 21K engaged sessions. No channel filter is identified.",
  period: "“This year (1 January–today)” compared with “Previous period”; the exact year and cutoff are not shown.",
} satisfies AnalyticsEvidence;
const desktop = (name: string, alt: string): ProjectImage => ({ src: `/media/work/${name}.webp`, alt, width: 1440, height: 1000 });
const mobile = (name: string, alt: string): ProjectImage => ({ src: `/media/work/${name}.webp`, alt, width: 780, height: 1688 });
export const projects: readonly CaseProject[] = [
  {
    id: "ilab", slug: "ilab", title: "iLab", industry: "Device repair & repair parts", scope: "Design, development, service architecture & commerce",
    workOrder: 1, presentationMode: "systems",
    categories: ["custom-development", "business-websites", "ecommerce"],
    summary: "A repair service website and a parts catalog, connected by clear device and model navigation.",
    introduction: "A repair customer needs to find the right service. A parts buyer needs to identify the right component. iLab brings these different needs into a related service website and product catalog.",
    disciplines: ["design", "development", "ecommerce", "seo"], websiteUrl: "https://ilab.lv",
    cover: desktop("ilab-desktop", "iLab repair website with device navigation and a prominent repair inquiry action"),
    evidence: [{ title: "Public service website and shop", source: "https://ilab.lv", verifiedOn: "2026-11-16", note: "Public interface observations; no private administration or transaction testing." }],
    sections: [
      { title: "The project", paragraphs: ["iLab is a repair business with a wide range of device services and a separate repair-parts catalog. The project scope covers custom web design and development, responsive interfaces, service page architecture, shop functionality, technical SEO and optimization.", "The scope also includes custom administration, connecting the public website with the practical work of managing a service and catalog business."] },
      { title: "Two journeys, one clear structure", paragraphs: ["The challenge is different on each side of the business. Someone with a broken device may know the symptom but not the repair name. A parts buyer needs precise device, model and component information.", "The service experience starts with recognizable device families and repair information. The shop starts with a device-to-model-to-part selection path, keeping the next choice specific to the task."] },
      { title: "Design around the next decision", paragraphs: ["The interface gives service categories, pricing paths and contact options distinct roles. Large headings establish the topic, shorter text explains the offer, and clearly separated actions make the next step recognizable. Device imagery adds context without replacing useful labels.", "On smaller screens, the same priorities become a single-column experience: identify the device, understand the service and reach the business. Typographic hierarchy and generous spacing preserve a readable route through detailed repair information."], image: mobile("ilab-mobile", "Actual mobile iLab repair homepage with device service navigation") },
      { title: "A service website with depth", paragraphs: ["The public site groups services around Apple and Android devices, computers, Dyson equipment and cameras. Repair information is available through service-specific pages, alongside prices and contact paths for the two Riga locations.", "The iPhone repair section leads into more specific needs such as screen and battery replacement. That hierarchy makes it possible to move from a general device question to a relevant repair page without treating every service as an unrelated destination."], image: desktop("ilab-service", "iLab iPhone repair page showing specific repair information and navigation") },
      { title: "From device to compatible part", paragraphs: ["The shop uses a guided finder that moves from device type to model and then to the required part. Product information includes compatibility and SKU details, which matter when visually similar components fit different models.", "Where a price is unavailable, the catalog provides a Send Inquiry action. That gives the buyer a next step while preserving the context of the part they are looking for."], image: desktop("ilab-shop-finder", "iLab parts finder with device, model and part selection") },
      { title: "A catalog built for specific choices", paragraphs: ["A repair-parts shop needs more than product imagery. Categories, product names and compatibility details work together to make selection understandable. The catalog and repair website have related subject matter but support different visitor intentions.", "The shop gives parts buyers a dedicated browsing and inquiry experience, while repair customers can stay focused on finding the right service."] , image: desktop("ilab-shop", "Actual iLab repair-parts shop and product catalog") },
      { title: "SEO & optimization", paragraphs: ["Useful search visibility starts with pages that answer a specific need. iLab connects service content, technical metadata and internal navigation so people and search engines can follow the repair offer from a broad device category to a particular service.", "The service hierarchy connects broad device pages with focused repairs, including iPhone screen and battery replacement. Unique titles, descriptions and canonical URLs give those pages distinct identities. Internal links connect repair information, prices and contact destinations.", "The service website connects Latvian and Russian versions with language alternatives. For example, /iphone-remonts corresponds to /ru/remont-iphone, with the Latvian page as the default. This keeps the language relationship explicit alongside the content hierarchy.", "Structured data describes the organization, website, local business locations, breadcrumbs and frequently asked questions. Service pages also describe services, offers, instructions and related items. These foundations help search engines interpret the service content and its relationships."], analyticsEvidence: [ilabTrafficEvidence, ilabSearchEvidence] },
      { title: "The delivered experience", paragraphs: ["A complete service website and parts catalog, with a clear route for two different audiences. Repair customers can move from their device to a specific service. Parts buyers can narrow their search by model and compatibility.", "The value is in how those pieces work together: a coherent interface, detailed content, responsive layouts and a service architecture that can support further development."] },
    ],
  },
  {
    id: "infoman", slug: "infoman", title: "Info Man", industry: "Public data & civic analytics", scope: "Brand identity, data architecture & custom web platform",
    workOrder: 2, featuredInCarousel: true, presentationMode: "systems",
    categories: ["custom-development", "business-websites"],
    disciplines: ["design", "development", "seo"], websiteUrl: "https://infoman.lt",
    summary: "An automated Lithuanian public-data platform bringing daily prices, live energy rates and historical national statistics into one searchable interface.",
    introduction: "Public figures usually live across dozens of separate institutional portals. Info Man gathers automated daily updates—from Nord Pool electricity exchange rates and supermarket promotions to long-term national statistics since 1990—and presents them with clear sources and direct navigation.",
    cover: desktop("infoman-desktop", "Info Man Lithuanian public-data platform homepage with live macro ticker, search and daily metrics"),
    evidence: [{ title: "Public data platform", source: "https://infoman.lt", verifiedOn: "2026-12-24", note: "Public interface observations and live captures." }],
    sections: [
      { title: "Public numbers, organized for daily use", paragraphs: ["Info Man brings 35+ public-data sections together in a calm editorial interface designed for fast scanning. A live top ticker highlights key national indicators, while the opening screen pairs direct search with four immediate daily figures: next-day electricity exchange pricing, active retail promotions, open grant calls and inflation.", "The platform supports Lithuanian and English switching, light and dark themes, page bookmarking and installable web-app access so returning visitors can check daily figures without friction."] },
      { title: "Live energy pricing at a glance", paragraphs: ["The electricity view tracks day-ahead Nord Pool exchange prices for Lithuania via Elering on an hourly basis. Visitors immediately see the cheapest three-hour window, daily average and hourly bar chart alongside plain-language context distinguishing wholesale exchange rates from final utility bills."], image: desktop("infoman-elektra", "Info Man day-ahead Nord Pool electricity exchange price chart for Lithuania") },
      { title: "Comparing everyday retail offers", paragraphs: ["The retail promotions section collects daily flyers from six Lithuanian supermarket chains—Maxima, Rimi, Iki, Lidl, Norfa and Aibė—into one filterable index. Unit-price highlights surface the lowest prices for everyday staples, with search, store counts, category tabs and a filter for non-loyalty deals."], image: desktop("infoman-akcijos", "Info Man supermarket promotions aggregator across six Lithuanian retail chains") },
      { title: "Long-term context since 1990", paragraphs: ["Beyond daily prices, Lietuva skaičiais organizes demographic, economic and societal datasets from Eurostat, the ECB, Statistics Lithuania, Sodra, Regitra and other official sources. Each indicator pairs the latest figure and trend with a dedicated historical series and explicit source links."], image: desktop("infoman-skaiciai", "Info Man Lithuania in numbers statistics overview with demographic indicators and source links") },
      { title: "Readable data on smaller screens", paragraphs: ["On mobile, the dense multi-source platform simplifies into a clear vertical rhythm: live macro ticker, instant search, quick language and theme controls, and two-column daily summary tiles that stay legible with a thumb."], image: mobile("infoman-mobile", "Info Man mobile homepage showing live data ticker, search and daily summary metrics") },
    ],
  },
  {
    id: "dakiflis", slug: "dakiflis", title: "DAKIFLIS", industry: "Specialist tiling & renovation", scope: "Brand identity, business cards & bilingual architectural website",
    workOrder: 3, featuredInCarousel: true, presentationMode: "identity",
    categories: ["brand-identity", "business-websites", "custom-development"],
    disciplines: ["design", "development"], websiteUrl: "https://dakiflis.no",
    summary: "Brand identity, print collateral and a bilingual Norwegian/English website for an architectural tiling and renovation specialist in Oslo.",
    introduction: "Specialist tiling lives in alignment, mitered corners and disciplined preparation. DAKIFLIS needed a visual identity, print stationery and a bilingual website in Norwegian and English that reflect the same architectural precision.",
    cover: desktop("dakiflis-desktop", "DAKIFLIS Norwegian specialist tiling website hero with monochrome architectural stonework"),
    evidence: [{ title: "Public website and print business card artwork", source: "https://dakiflis.no", verifiedOn: "2026-12-24", note: "Public bilingual interface captures alongside brand identity and print business card designs." }],
    sections: [
      { title: "A mark built from tile geometry", paragraphs: ["The identity centers on a segmented geometric cube monogram forming an architectural D, paired with a two-weight DAKIFLIS wordmark and the subtitle Spesialistflis & Renovering.", "That same structural language carries directly into print: thick matte business cards split diagonally between warm stone and deep charcoal, accented with fine geometric wireframe lines from the mark and clear Norwegian contact details."], gallery: [{ src: "/media/work/dakiflis-logo-showcase.webp", alt: "DAKIFLIS logo and Spesialistflis & Renovering subtitle debossed on honed warm limestone tile", width: 1248, height: 832, caption: "Logo showcase on honed architectural limestone" }, { src: "/media/work/dakiflis-business-cards.webp", alt: "DAKIFLIS matte diagonal black and stone-white printed business cards stacked on dark basalt slate", width: 1248, height: 832, caption: "Printed business cards" }] },
      { title: "Four disciplines, one technical standard", paragraphs: ["The website structures the company's work into four clear disciplines: industrial and commercial tiling, residential floors and walls, bespoke architectural and design tile work—such as herringbone and 45° mitered basalt edges—and full wet-room bathroom renovations.", "Restrained architectural grid lines, monochrome photography and concise technical details communicate craft and preparation rather than generic trade templates."], image: desktop("dakiflis-services", "DAKIFLIS services section presenting four specialist tiling disciplines") },
      { title: "Filterable project presentation", paragraphs: ["Selected projects and contractor references are organized with discipline filters—commercial, residential, specialist design and bathroom renovation—pairing large-format stone photography with exact tile dimensions and material specifications."], image: desktop("dakiflis-projects", "DAKIFLIS filterable selected projects and contractor references") },
      { title: "A direct path to a project estimate", paragraphs: ["The closing inquiry band shifts to a deep charcoal architectural surface, placing the Oslo and Akershus service area, direct phone and email beside a focused inquiry form tailored by project type."], image: desktop("dakiflis-contact", "DAKIFLIS dark architectural contact section and project inquiry form") },
      { title: "Architectural clarity on mobile", paragraphs: ["On smaller viewports, the Norwegian/English switcher, primary inquiry action, four service shortcuts and monochrome stonework photography remain cleanly framed without clutter."], image: mobile("dakiflis-mobile", "DAKIFLIS mobile homepage showing headline, bilingual switcher and architectural photography") },
    ],
  },
  {
    id: "frio-estrella", slug: "frio-estrella", title: "FRIO ESTRELLA", industry: "Air conditioning & ventilation", scope: "Service website & interactive estimate experience", disciplines: ["design", "development"], websiteUrl: "https://frioestrella.com",
    workOrder: 8, presentationMode: "business",
    categories: ["custom-development", "business-websites"],
    summary: "A service-led website that connects cooling needs with an interactive estimate and a quote inquiry.", introduction: "Air conditioning is a considered purchase. The website introduces installation, maintenance, repair and ventilation, then gives visitors a practical way to explore an initial estimate.",
    cover: desktop("frio-desktop", "FRIO ESTRELLA air-conditioning website with service information"),
    sections: [
      { title: "Make the offer understandable", paragraphs: ["The public Latvian website brings air-conditioning installation, maintenance and repair together with ventilation services. The information needs to help visitors distinguish the type of help they need before asking for a quote.", "Service explanations and contact options provide a path from a broad requirement to a more specific conversation."] },
      { title: "An estimate that starts a conversation", paragraphs: ["The interactive calculator includes service, room area, equipment class and additional options. These choices give the estimate context rather than presenting one price as appropriate for every property.", "The calculator describes its estimate as nonbinding and offers a quote request. The useful outcome is a better-informed inquiry, not a promise that the displayed estimate is a final installation price."], image: desktop("frio-calculator", "FRIO ESTRELLA interactive air-conditioning estimate calculator") },
      { title: "A practical mobile path", paragraphs: ["Service browsing and inquiry remain the central tasks on a smaller screen. The mobile presentation keeps the offer readable and contact within reach without requiring a desktop-sized interface."], image: mobile("frio-mobile", "FRIO ESTRELLA website captured on a mobile viewport") },
      { title: "AI-assisted conversation", paragraphs: ["An AI chatbot adds a conversational way to ask for help alongside the service information, interactive estimate and direct contact options. It complements the existing paths through the website, giving visitors another way to approach a question."] },
      { title: "What this work demonstrates", paragraphs: ["A service website can do more than list capabilities. A focused interactive tool helps visitors articulate their needs before a personal consultation.", "Service information, a contextual estimate and a clear quote request form a connected journey from initial interest to a useful conversation."] },
    ],
  },
  {
    id: "latvir", slug: "latvir", title: "LATVIR", industry: "Funeral services", scope: "Service information & contact-focused website", disciplines: ["design", "development"], websiteUrl: "https://www.latvir.lv",
    workOrder: 10, presentationMode: "business",
    categories: ["business-websites"],
    summary: "A calm information hierarchy for a service where clarity and immediate contact matter.", introduction: "Some websites are used during difficult moments. LATVIR’s funeral-services website needs to provide understandable information and an immediate route to personal help.",
    cover: desktop("latvir-desktop", "LATVIR funeral-services website with prominent telephone contact"),
    sections: [
      { title: "Clarity at a sensitive moment", paragraphs: ["The public site introduces funeral services with service explanations, a gallery and frequently asked questions. A prominent 24-hour telephone contact addresses an immediate need without making visitors work through a long inquiry process.", "The design task is to make the information available without making the interface compete with it."] },
      { title: "Give information a clear order", paragraphs: ["Service descriptions explain the offer while contact remains visible as the next step. Frequently asked questions give visitors another route to practical information.", "The public interface also includes a Russian-language control. Language availability is described as an interface observation, without assuming a particular translation or content-management system."] },
      { title: "Contact on a smaller screen", paragraphs: ["On mobile, the hierarchy must continue to favor readable service information and direct contact. The actual mobile view shows how the site presents those priorities."], image: mobile("latvir-mobile", "Actual mobile LATVIR service website and contact information") },
      { title: "AI-assisted conversation", paragraphs: ["An AI chatbot provides an additional conversational route for questions alongside the service information and direct contact options. The website continues to give visitors a clear path to personal help."] },
      { title: "What this work demonstrates", paragraphs: ["A restrained service website makes a complex, sensitive offer easier to approach. Service explanations, practical questions and prominent contact work together around the visitor’s immediate needs."] },
    ],
  },
  {
    id: "fixmobile", slug: "fixmobile", title: "FixMobile", industry: "Mobile devices & accessories", scope: "Identity, interface design & online shop", disciplines: ["design", "development", "ecommerce"],
    workOrder: 9, presentationMode: "identity",
    categories: ["custom-development", "ecommerce", "brand-identity", "creative-marketing"],
    summary: "Brand and shop design brought together across product browsing and detail pages.", introduction: "FixMobile combines identity work with a commerce interface. Original project materials show the website, product presentation and supporting brand applications.",
    cover: { src: "/media/work/fixmobile-overview.webp", alt: "Original FixMobile project presentation showing the website and visual identity", width: 1600, height: 1600 },
    caseHero: { src: "/media/work/fixmobile-logo-showcase.webp", alt: "Original FixMobile logo and brand identity presentation", width: 768, height: 512 },
    sections: [
      { title: "An identity, redesigned", paragraphs: ["The project began with a brand identity redesign, including a new logo and a consistent visual direction for digital and physical touchpoints. The original before-and-after materials show that change in the mark itself."], gallery: [{ src: "/media/work/fixmobile-logo-before.webp", alt: "Original FixMobile logo before the redesign", width: 758, height: 350, caption: "Before" }, { src: "/media/work/fixmobile-logo-after.webp", alt: "Redesigned FixMobile logo from the original project archive", width: 758, height: 350, caption: "After" }] },
      { title: "A brand beyond the screen", paragraphs: ["Campaign visuals and shop displays extend the identity beyond the storefront interface. The archive includes a billboard presentation and an indoor display, showing the same visual language at different scales."], gallery: [{ src: "/media/work/fixmobile-campaign.webp", alt: "Original FixMobile billboard and campaign presentation", width: 1600, height: 1000, caption: "Campaign and billboard presentation" }, { src: "/media/work/fixmobile-shop-display.webp", alt: "FixMobile branded indoor shop display from the original project archive", width: 960, height: 960, caption: "Indoor shop display" }] },
      { title: "Everyday brand applications", paragraphs: ["Business cards and a branded football-jersey presentation show the identity working in physical formats. These original materials broaden the project beyond website and product-page design."], gallery: [{ src: "/media/work/fixmobile-business-cards.webp", alt: "Original FixMobile business card designs", width: 1338, height: 1338, caption: "Business cards" }, { src: "/media/work/fixmobile-jersey.webp", alt: "Original presentation of FixMobile branding on a football jersey", width: 525, height: 525, caption: "Branded jersey presentation" }] },
      { title: "A connected identity and storefront", paragraphs: ["FixMobile brings identity design and custom online-shop work together. The visual materials connect the logo, website and product presentation in one recognizable system.", "The scope documented in the original portfolio includes product and order administration, as well as structured product information. The storefront is one part of a broader commerce experience.", "The custom e-commerce website was built with Next.js and Firebase integration, with a dedicated administration panel for products and orders. A structured product database and tailored product imagery support the catalog and its management."], image: { src: "/media/work/fixmobile-overview.webp", alt: "Original FixMobile project presentation showing the website and visual identity", width: 1600, height: 1600 } },
      { title: "Make the product the focus", paragraphs: ["The product-page design brings imagery and product information together within the storefront. It complements the wider identity presentation: the brand has to function at the point where a visitor is evaluating an individual item."], image: { src: "/media/work/fixmobile-product.webp", alt: "Original FixMobile product-page design from the project archive", width: 1600, height: 608 } },
    ],
  },
  {
    id: "seoquill", slug: "seoquill", title: "SeoQuill", industry: "Content services", scope: "Website design & custom ordering interface", disciplines: ["design", "development"],
    workOrder: 7, featuredInCarousel: true, presentationMode: "business",
    categories: ["custom-development", "brand-identity"],
    summary: "A content-services website with a dedicated ordering interface.", introduction: "SeoQuill’s original project materials connect a service presentation with a custom content-ordering experience. The website needs to explain the offer and help turn it into a structured request.",
    cover: { src: "/media/work/seoquill-cover.webp", alt: "Original SeoQuill content-services homepage design", width: 600, height: 500 },
    sections: [
      { title: "Explain a service before asking for an order", paragraphs: ["The home, about and services interfaces establish the offer before the visitor reaches a content order. The website gives the form context: what is being commissioned and why it is useful.", "The project connects brand identity, the core product concept and a custom content-ordering website."], image: { src: "/media/work/seoquill-logo.webp", alt: "Original SeoQuill logo and visual identity presentation", width: 1024, height: 1024 } },
      { title: "A structured ordering experience", paragraphs: ["The ordering screen provides a dedicated interface for a content request. This is the point where a general service offer becomes a more specific set of requirements.", "Custom ordering tools benefit from an agreed workflow: collect the information needed to understand the request and make the next action clear."], image: { src: "/media/work/seoquill-order.webp", alt: "Original SeoQuill custom content-ordering form interface", width: 1600, height: 2436 } },
      { title: "A complete visual journey", paragraphs: ["The full homepage gives context to the ordering interface and shows the broader visual system. Service presentation and a tailored ordering experience become parts of the same product.", "Original project archive: homepage and custom ordering interface."], image: { src: "/media/work/seoquill-overview.webp", alt: "Full original SeoQuill homepage design from the project archive", width: 600, height: 2314 } },
    ],
  },
  {
    id: "masterbean", slug: "masterbean", title: "MasterBean", industry: "Coffee roasting", scope: "Brand identity, packaging, website & WooCommerce shop", disciplines: ["design", "development", "ecommerce"],
    workOrder: 5, featuredInCarousel: true, presentationMode: "identity",
    categories: ["ecommerce", "brand-identity", "creative-marketing"],
    summary: "A coffee brand connected across its identity, packaging and WordPress online store.",
    introduction: "MasterBean brings the physical and digital sides of a coffee brand together. The original project archive documents a complete branding package, packaging design, a website concept and an online store built with WordPress and WooCommerce.",
    cover: { src: "/media/work/masterbean-cover.webp", alt: "Original MasterBean coffee website design from the project archive", width: 1039, height: 780 },
    introVideo: { src: "/media/projects/masterbean-intro.mp4", poster: "/media/projects/masterbean-intro-poster.webp", logo: "/media/projects/masterbean-logo.svg", width: 854, height: 480 },
    introPlacement: "hero",
    sections: [
      { title: "A recognizable coffee brand", paragraphs: ["The scope began with a complete branding package: logo design, packaging and visual direction. Those decisions establish how the business presents its coffee before the customer reaches a product page.", "The original packaging materials show the identity working across bags and product applications."], gallery: [{ src: "/media/work/masterbean-logo.webp", alt: "Original MasterBean embossed coffee identity and logo presentation", width: 768, height: 512, caption: "Coffee identity and logo" }, { src: "/media/work/masterbean-bags.webp", alt: "MasterBean coffee bag designs from the original branding project", width: 1536, height: 1024, caption: "Packaging applications" }] },
      { title: "From packaging to the online store", paragraphs: ["The website concept carries that visual identity into a digital storefront. The store was built with WordPress and WooCommerce, connecting the brand presentation with product browsing and shopping.", "The archived full-page design shows how the coffee, packaging and website were considered as parts of the same experience."], image: { src: "/media/work/masterbean-overview.webp", alt: "Complete original MasterBean website design", width: 1039, height: 2441 } },
      { title: "One identity across different formats", paragraphs: ["Packaging has to work as an object as well as an image in an online store. The project connects logo, package design and commerce presentation without treating each as a separate identity.", "These are original portfolio materials documenting design and implementation scope."], image: { src: "/media/work/masterbean-packages.webp", alt: "MasterBean packaging designs from the original project archive", width: 1536, height: 1024 } },
    ],
  },
  {
    id: "rubinrub", slug: "rubinrub", title: "RubinRub", industry: "Gourmet café", scope: "WordPress website, promotional design & custom internal dashboard", disciplines: ["design", "development"],
    workOrder: 4, featuredInCarousel: true, presentationMode: "business",
    categories: ["custom-development", "business-websites", "creative-marketing"],
    summary: "An established cafe identity carried into a WordPress website, promotional visuals and a custom dashboard for daily operations.",
    introduction: "RubinRub already had a brand identity. The project translated that established character into a WordPress website and promotional visuals shaped around the cafe’s aesthetic and values. A custom internal dashboard supports expense and purchase tracking, stock management and dish costing.",
    cover: { src: "/media/work/rubinrub-cover.webp", alt: "Original RubinRub gourmet café website design", width: 1200, height: 1321 },
    introVideo: { src: "/media/projects/rubinrub-intro.mp4", poster: "/media/projects/rubinrub-intro-poster.webp", logo: "/media/projects/rubinrub-logo.svg", width: 854, height: 480 },
    introPlacement: 0,
    sections: [
      { title: "Build on an established identity", paragraphs: ["The design and development work focused on the café’s WordPress website. The existing brand guided the layout and imagery, keeping the digital presentation connected with the business’s own character.", "The work was developed in collaboration with the client, aligning the website with their values and aesthetic."], gallery: [{ src: "/media/archive/rubinrub/678517b4a3d73a68e009cd1e.webp", alt: "RubinRub food and drinks presentation with a branded coffee cup", width: 1200, height: 675, caption: "Food and drinks presentation" }, { src: "/media/archive/rubinrub/interior.webp", alt: "RubinRub cafe interior and floral wall", width: 800, height: 1013, caption: "Cafe interior" }] },
      { title: "Give each part of the visit context", paragraphs: ["The archived booking and menu designs show different parts of the café’s digital presentation. Each has a distinct purpose while remaining within the same visual language.", "The menu and booking layouts extend the existing cafe identity into practical information for a visitor."], image: { src: "/media/work/rubinrub-booking.webp", alt: "Original RubinRub booking interface design from the project archive", width: 960, height: 688 } },
      { title: "A consistent promotional presence", paragraphs: ["The project also included custom visuals for social media and promotional use. These extended the established identity beyond the website, supporting a consistent presentation across digital touchpoints."], image: { src: "/media/work/rubinrub-menu.webp", alt: "RubinRub menu presentation from the original project archive", width: 1200, height: 1312 } },
      { title: "A dashboard for cafe operations", paragraphs: ["Alongside the public website, I built a custom internal dashboard for the cafe. It brings expense and purchase tracking, stock management and dish costing into the same working tool."], image: { src: "/media/work/rubinrub-dashboard-login.jpg", alt: "RubinRub internal dashboard sign-in screen with blank login fields", width: 1600, height: 723 } },
      { title: "Organize the dishes behind the menu", paragraphs: ["Dish management is part of that operational work. The dashboard view shows dishes organized into categories with their menu prices, keeping the list readable as the menu changes."], image: { src: "/media/work/rubinrub-dashboard-dishes.jpg", alt: "RubinRub dashboard showing categorized dishes and menu prices", width: 1600, height: 955 } },
    ],
  },
  {
    id: "btx-outlet", slug: "btx-outlet", title: "BTX Outlet", industry: "Clothing retail & wholesale", scope: "Branding, product photography & OpenCart e-commerce", disciplines: ["design", "development", "ecommerce"],
    workOrder: 12, presentationMode: "identity", coverPosition: "center",
    categories: ["ecommerce", "brand-identity", "creative-marketing"],
    summary: "A refreshed retail identity, original product photography and an OpenCart storefront.",
    introduction: "BTX Outlet connects clothing retail and wholesale with a recognizable visual presentation. The original portfolio documents logo redesign, digital and print materials, product photoshoots and an e-commerce website built on OpenCart.",
    cover: { src: "/media/archive/btx-outlet/billboard.webp", alt: "BTX Outlet seasonal retail billboard campaign presentation", width: 1200, height: 707 },
    caseHero: { src: "/media/archive/btx-outlet/black-friday.webp", alt: "BTX Outlet Black Friday campaign with dark ornamental imagery and pink balloons", width: 1200, height: 628 },
    introVideo: { src: "/media/projects/btx-outlet-intro.mp4", poster: "/media/projects/btx-outlet-intro-poster.webp", logo: "/media/projects/btx-outlet-logo.svg", width: 854, height: 480 },
    introPlacement: 0,
    sections: [
      { title: "A refreshed retail identity", paragraphs: ["The logo was redesigned alongside consistent visual materials for print and digital use. The scope connects the brand’s retail presentation with the materials used to promote its products."], gallery: [{ src: "/media/work/btx-outlet-logo-before.webp", alt: "BTX Outlet logo before the identity redesign", width: 758, height: 350, caption: "Before" }, { src: "/media/work/btx-outlet-logo-after.webp", alt: "Redesigned BTX Outlet logo from the original project archive", width: 758, height: 350, caption: "After" }] },
      { title: "Campaigns at retail scale", paragraphs: ["The identity carries into promotional work, from a Black Friday campaign to billboard and seasonal poster presentations. These materials connect product promotion with the wider retail brand."], image: { src: "/media/archive/btx-outlet/billboard.webp", alt: "BTX Outlet billboard presentation", width: 1200, height: 707 }, gallery: [{ src: "/media/archive/btx-outlet/poster-left.webp", alt: "BTX Outlet seasonal campaign design", width: 400, height: 550, caption: "Seasonal campaign design" }, { src: "/media/archive/btx-outlet/poster-center.webp", alt: "BTX Outlet seasonal campaign poster", width: 400, height: 550, caption: "Seasonal campaign poster" }, { src: "/media/archive/btx-outlet/poster-right.webp", alt: "BTX Outlet seasonal promotional poster", width: 400, height: 550, caption: "Seasonal promotional poster" }] },
      { title: "Bring the products into the storefront", paragraphs: ["Product photoshoots created branded imagery for marketing and e-commerce. The store was designed and developed on OpenCart, with custom display features supporting product presentation and promotions.", "The archive shows how the storefront and identity were brought together."], image: { src: "/media/work/btx-outlet-shop.webp", alt: "Original BTX Outlet OpenCart storefront design", width: 1425, height: 880 } },
      { title: "Photography as part of the interface", paragraphs: ["Product photography is part of how a clothing store communicates its offer. The project combines those images with a branded storefront rather than treating photography and interface design as unrelated work.", "Original project archive: branding, photography and e-commerce design materials."], image: { src: "/media/work/btx-outlet-product.webp", alt: "BTX Outlet product presentation from the original commerce project", width: 700, height: 580 } },
    ],
  },
  {
    id: "stefanel-riga", slug: "stefanel-riga", title: "Stefanel Riga", industry: "Fashion retail", scope: "Visual merchandising, retail design & marketing materials", disciplines: ["design"],
    workOrder: 13, presentationMode: "creative", coverPosition: "center",
    categories: ["creative-marketing"],
    summary: "In-store visual merchandising and marketing design for a fashion retail environment.",
    introduction: "Stefanel Riga is retail and creative work: in-store visual merchandising, product presentation and print and digital marketing materials. It shows another side of the design practice, shaped by physical space and a fashion brand’s existing identity.",
    cover: { src: "/media/work/stefanel-riga-cover.webp", alt: "Original Stefanel Riga fashion retail presentation", width: 1600, height: 1060 },
    introVideo: { src: "/media/projects/stefanel-riga-intro.mp4", poster: "/media/projects/stefanel-riga-intro-poster.webp", logo: "/media/projects/stefanel-riga-logo.svg", width: 854, height: 480 },
    introPlacement: 0,
    sections: [
      { title: "Design within a physical space", paragraphs: ["The work involved managing in-store visual merchandising with attention to product presentation and the customer experience. Layouts and displays were planned around color theory, spatial balance and seasonal trends.", "This is a visual merchandising project, rather than a website development case study."], image: { src: "/media/work/stefanel-riga-merchandising.webp", alt: "Stefanel Riga in-store visual merchandising from the original portfolio", width: 1200, height: 891 } },
      { title: "Connect the store with its campaigns", paragraphs: ["Collaboration with the retail team kept the visual presentation aligned with brand messaging and campaigns. Print and digital marketing materials supported the retail work and reinforced the established identity.", "The original archive records a practice spanning product displays, retail communication and graphic design."], image: { src: "/media/work/stefanel-riga-print.webp", alt: "Stefanel Riga print and marketing design materials", width: 1200, height: 669 }, gallery: [{ src: "/media/archive/stefanel-riga/1.webp", alt: "Stefanel Riga outdoor campaign placement", width: 640, height: 960, caption: "Outdoor campaign placement" }, { src: "/media/archive/stefanel-riga/2.webp", alt: "Stefanel Riga outdoor advertising presentation", width: 960, height: 639, caption: "Outdoor advertising" }] },
    ],
  },
  {
    id: "numoscape", slug: "numoscape", title: "Numoscape", industry: "Numerology & personal reflection", scope: "Platform design, custom calculations & payment integration", disciplines: ["design", "development"],
    workOrder: 6, featuredInCarousel: true, presentationMode: "business",
    categories: ["custom-development"],
    summary: "A numerology platform connecting personal readings, calculation tools and paid access in one considered interface.",
    introduction: "Numoscape brings a range of numerology calculations into a connected digital product. The work combines a calm visual presentation with date-based readings, distinct tool routes and an account flow leading to paid access.",
    cover: { src: "/media/work/numoscape-personal-reading.jpg", alt: "Numoscape personal numerology reading interface with birth-date input and warm editorial design", width: 1558, height: 863 },
    sections: [
      { title: "Give the product a clear starting point", paragraphs: ["The homepage introduces numerology as a language for personal reflection, then gives visitors clear routes into readings and tools. Warm neutral tones, fine gold details and spacious typography connect the explanatory content with the interactive product."], image: { src: "/media/work/numoscape-homepage.jpg", alt: "Full Numoscape homepage showing its introduction, birth-date entry and reading options", width: 322, height: 1600 } },
      { title: "From a date to a personal reading", paragraphs: ["A birth date is the starting point for the personal reading. The platform includes calculations and reading content organized around that input, with a dedicated interface for changing the date and exploring the result."], image: { src: "/media/work/numoscape-personal-reading.jpg", alt: "Numoscape personal reading screen with a birth-date field and Change date action", width: 1558, height: 863 } },
      { title: "One structure for different tools", paragraphs: ["Reading, Forecast, Year Map, Compatibility and Tools are presented as distinct routes within the same navigation. This keeps the broader set of calculations connected without making every interaction part of one long page."] },
      { title: "Connect accounts with paid access", paragraphs: ["The project includes payment integration for paid readings. Before purchase, the interface asks the visitor to sign in or create an account, placing the reading offer and account actions together in a focused access flow."], image: { src: "/media/work/numoscape-account-access.jpg", alt: "Numoscape account-before-payment panel showing a personal reading offer and blank sign-in fields", width: 1527, height: 867 } },
    ],
  },
  {
    id: "dexicon", slug: "dexicon", title: "Dexicon", industry: "Business presentation", scope: "Business website design", disciplines: ["design"],
    workOrder: 11, presentationMode: "business",
    categories: ["business-websites"],
    summary: "A focused business website design with a clear company offer, structured information and a blue-and-gold visual direction.",
    introduction: "Dexicon is a web design project for a business presentation website. The design translates the company's offer into a clear opening statement, an explanation of its operating model and visible contact information.",
    cover: { src: "/media/work/dexicon-homepage-design.jpg", alt: "Dexicon business homepage design with dark blue backgrounds, gold accents and structured company information", width: 612, height: 1600 },
    sections: [
      { title: "Make the company offer easy to follow", paragraphs: ["The page moves from the central offer into an explanation of the business model, supporting information and contact details. Large headings and clear changes in scale help organize the content into a readable company presentation."], image: { src: "/media/work/dexicon-homepage-design.jpg", alt: "Full uncropped Dexicon homepage design showing the opening offer, operating-model sections and contact footer", width: 612, height: 1600 } },
      { title: "A consistent blue-and-gold language", paragraphs: ["Deep blue surfaces, restrained gold accents and simple line graphics give the page a consistent visual direction. The scope here is website design: the supplied homepage shows the proposed information hierarchy and visual presentation."] },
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
