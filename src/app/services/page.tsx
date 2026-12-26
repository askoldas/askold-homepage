import Image from "next/image";
import Link from "next/link";
import { ArtPageHeading } from "@/components/work/art-page-heading";
import { PageShell } from "@/components/site/site-shell";
import { PageInquiry } from "@/components/interior/page-inquiry";
import { TechnicalSelector } from "@/components/services/technical-selector";
import { IdentityCarousel } from "@/components/services/identity-carousel";
import { aiAutomationOffer, identityDeliverables, improvementServices, serviceDirectory, webDeliverables } from "@/components/services/services-content";
import { CaseLightbox } from "@/components/work/case-lightbox";
import { getProject, ilabAhrefsEvidence, ilabTrafficEvidence, ilabWebVitalsEvidence } from "@/content/projects";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata = pageMetadata("Design engineering, brand identity & web services", "Design engineering, brand identity, web design, custom development, e-commerce, web applications, AI integration and automation, SEO and ongoing support by Askold Makrikov.", "/services");

export default function ServicesPage() {
  const webExamples = [
    { project: getProject("ilab")!, caption: "iLab — repair-service website" },
    { project: getProject("fixmobile")!, caption: "FixMobile — e-commerce design" },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Independent Design Engineering & Brand Services",
        provider: { "@type": "Person", name: "Askold Makrikov", url: siteOrigin },
        url: `${siteOrigin}/services`,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: serviceDirectory.map(item => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: item.title, url: `${siteOrigin}/services#${item.id}` },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteOrigin },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteOrigin}/services` },
        ],
      },
    ],
  };
  return <PageShell><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} /><div className={styles.page}>
    <ArtPageHeading kind="services" />
    <nav className={`container ${styles.directory}`} aria-labelledby="services-directory-heading">
      <h2 id="services-directory-heading">Services</h2>
      <ol>{serviceDirectory.map((service, index) => <li key={service.id}><a href={`#${service.id}`}><span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span className={styles.serviceName}>{service.title}</span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M12 4v16m-6-6 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg></a></li>)}</ol>
    </nav>
    <section className={`${styles.chapter} ${styles.brand}`} aria-labelledby="brand-identity">
      <div className="container"><div className={styles.brandIntroduction}><h2 id="brand-identity">Brand identity &amp; visual design</h2><p>A recognizable identity, carried consistently from your website to the materials people hold.</p><ul className={styles.deliverables}>{identityDeliverables.map(item => <li key={item}>{item}</li>)}</ul></div>
        <IdentityCarousel />
        <Link className={styles.workLink} href="/work?discipline=brand-identity#project-index">Explore identity work</Link>
      </div>
    </section>
    <section className={`${styles.chapter} ${styles.web}`} aria-labelledby="design">
      <div className="container"><h2 id="design">Web design &amp; redesign</h2><p className={styles.webStatement}>Designed to make an impression.<br />Built to make a difference.</p><p className={styles.webDescription}>Clear structure, considered typography and responsive interfaces that help people understand your offer and take the next step.</p>
        <ul className={styles.deliverables}>{webDeliverables.map(item => <li key={item}>{item}</li>)}</ul>
        <div className={styles.webProof}>{webExamples.map(({ project, caption }) => <figure key={project.id}><Link className={styles.webPreview} href={`/work/${project.slug}`} aria-label={`Explore the ${project.title} website case study`}><Image src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} sizes="(max-width: 760px) 42vw, 300px" loading="lazy" /></Link><figcaption><Link href={`/work/${project.slug}`}>{caption}</Link></figcaption></figure>)}</div>
      </div>
    </section>
    <section className={`${styles.chapter} ${styles.technical}`} aria-labelledby="technical-heading"><div className="container"><h2 id="technical-heading">Built around your business.</h2><p className={styles.technicalIntroduction}>A website, a shop or a tailored web application, shaped around what the business needs to do.</p><TechnicalSelector /></div></section>
    <section className={`${styles.chapter} ${styles.aiChapter}`} aria-labelledby={aiAutomationOffer.id}>
      <div className="container">
        <div className={styles.aiIntro}>
          <div className={styles.aiHeadingGroup}>
            <span className={styles.number} aria-hidden="true">{aiAutomationOffer.number}</span>
            <h2 id={aiAutomationOffer.id}>{aiAutomationOffer.title}</h2>
          </div>
          <div className={styles.aiCopy}>
            <p className={styles.aiStatement}>{aiAutomationOffer.statement}</p>
            <p>{aiAutomationOffer.description}</p>
          </div>
        </div>
        <div className={styles.aiAreas}>
          {aiAutomationOffer.areas.map(area => (
            <article key={area.title} className={styles.aiArea}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
        <div className={styles.aiProof}>
          {aiAutomationOffer.proofs.map(proof => (
            <figure key={proof.href}>
              <Link className={styles.aiPreview} href={proof.href} aria-label={`Explore ${proof.title}`}>
                <Image src={proof.image.src} alt={proof.image.alt} width={proof.image.width} height={proof.image.height} sizes="(max-width: 760px) 88vw, 380px" loading="lazy" />
              </Link>
              <figcaption>
                <Link href={proof.href}>{proof.title}</Link>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
    <section className={`${styles.chapter} ${styles.improve}`} aria-labelledby="improve-heading"><div className="container"><h2 id="improve-heading">Good work doesn’t end at launch.</h2><div className={styles.improvementRows}>{improvementServices.map(service => <article className={styles.improvementRow} key={service.id} aria-labelledby={service.id}><div className={styles.improvementTitle}><span className={styles.number} aria-hidden="true">{service.number}</span><h3 id={service.id}>{service.title}</h3></div><div><p>{service.description}</p><ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>{service.id === "seo-performance" ? <CaseLightbox><div className={styles.seoEvidence}>
      <figure className={styles.seoPrimary}>
        <dl className={styles.seoMetrics}>{ilabTrafficEvidence.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd className={styles.seoMetricValue}>{metric.current}</dd><dd className={styles.seoMetricNote}>{metric.previous}</dd></div>)}</dl>
        <button type="button" data-lightbox-src={ilabTrafficEvidence.image.src} data-lightbox-alt={ilabTrafficEvidence.image.alt} data-lightbox-caption={ilabTrafficEvidence.caption} aria-label="Inspect full iLab traffic overview chart"><Image src={ilabTrafficEvidence.image.src} alt={ilabTrafficEvidence.image.alt} width={ilabTrafficEvidence.image.width} height={ilabTrafficEvidence.image.height} sizes="(max-width: 900px) 90vw, 760px" loading="lazy" /></button>
        <figcaption><p>{ilabTrafficEvidence.caption}</p></figcaption>
      </figure>
      <div className={styles.seoAudits}>
        <figure className={styles.seoAuditCard}>
          <div className={styles.seoAuditHeader}>
            <span className={styles.seoAuditTitle}>Mobile PageSpeed</span>
            <span className={styles.seoAuditScore}>96 / 100 Performance</span>
          </div>
          <button type="button" className={styles.seoAuditMedia} data-lightbox-src={ilabWebVitalsEvidence.image.src} data-lightbox-alt={ilabWebVitalsEvidence.image.alt} data-lightbox-caption={ilabWebVitalsEvidence.caption} aria-label="Inspect mobile PageSpeed Insights audit"><Image src={ilabWebVitalsEvidence.image.src} alt={ilabWebVitalsEvidence.image.alt} width={ilabWebVitalsEvidence.image.width} height={ilabWebVitalsEvidence.image.height} sizes="(max-width: 760px) 90vw, 370px" loading="lazy" /></button>
        </figure>
        <figure className={styles.seoAuditCard}>
          <div className={styles.seoAuditHeader}>
            <span className={styles.seoAuditTitle}>Ahrefs Site Audit</span>
            <span className={styles.seoAuditScore}>99 / 100 Site Health</span>
          </div>
          <button type="button" className={styles.seoAuditMedia} data-lightbox-src={ilabAhrefsEvidence.image.src} data-lightbox-alt={ilabAhrefsEvidence.image.alt} data-lightbox-caption={ilabAhrefsEvidence.caption} aria-label="Inspect Ahrefs site health and AI discoverability audit"><Image src={ilabAhrefsEvidence.image.src} alt={ilabAhrefsEvidence.image.alt} width={ilabAhrefsEvidence.image.width} height={ilabAhrefsEvidence.image.height} sizes="(max-width: 760px) 90vw, 370px" loading="lazy" /></button>
        </figure>
      </div>
      <div className={styles.evidenceLinks}><Link href="/work/ilab">Explore the iLab case study &amp; full reports</Link></div>
    </div></CaseLightbox> : null}</div></article>)}</div></div></section>
    <PageInquiry flush />
  </div></PageShell>;
}
