import { SignatureFoundation } from "@/components/hero/signature-foundation";
import { HomeContent } from "@/components/site/home-content";
import { Footer } from "@/components/site/site-shell";
import { MobileHomeActions } from "@/components/site/mobile-home-actions";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";

export const metadata = pageMetadata("Independent design engineering", "Design engineering, brand identity, web design and custom development by Askold Makrikov. Explore selected work and start a project by email or WhatsApp.", "/");

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteOrigin}/#website`,
        name: "Askold Makrikov",
        url: siteOrigin,
        description: "Independent design engineering, brand identity, web design, custom development, e-commerce, and AI integration.",
      },
      {
        "@type": "Person",
        "@id": `${siteOrigin}/#person`,
        name: "Askold Makrikov",
        url: siteOrigin,
        image: `${siteOrigin}/media/about/askold-portrait.webp`,
        jobTitle: "Independent Design Engineer & Brand Designer",
        email: "mailto:makrikovas@gmail.com",
        homeLocation: { "@type": "City", name: "Riga, Latvia" },
        knowsLanguage: ["en", "ru", "lt"],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteOrigin}/#service`,
        name: "Askold Makrikov Design Engineering",
        url: siteOrigin,
        email: "mailto:makrikovas@gmail.com",
        areaServed: "Europe",
        founder: { "@id": `${siteOrigin}/#person` },
        serviceType: ["Design Engineering", "Brand Identity", "Custom Web Development", "E-commerce", "AI Integration & Automation", "Technical SEO"],
      },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} /><SignatureFoundation><HomeContent /></SignatureFoundation><Footer homeActionBar /><MobileHomeActions /></>;
}
