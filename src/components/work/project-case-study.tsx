import Image from "next/image";
import Link from "next/link";
import type { CaseProject } from "@/content/projects";
import { ProjectIntroduction } from "./project-introduction";
import { VerifiedResults } from "./project-media";
import { AnalyticsEvidencePanels } from "./analytics-evidence";
import { ProjectArchive } from "./project-archive";
import { CaseLightbox } from "./case-lightbox";
import styles from "./project-case-study.module.css";

export function ProjectCaseStudy({ project }: { project: CaseProject }) {
  const mode = project.presentationMode ?? "business";
  const hero = project.caseHero || project.cover;
  const placement = project.introPlacement ?? "after-overview";
  const externalLinks = project.links?.length
    ? project.links
    : project.websiteUrl
      ? [{ label: `Visit ${project.title}`, href: project.websiteUrl }]
      : [];

  return <CaseLightbox><article className={`${styles.caseStudy} ${styles[mode]}`}>
    <header className={`container ${styles.heading}`}><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/work">Work</Link><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span></nav><h1>{project.title}</h1>
      <div className={styles.introduction}><div><p>{project.summary}</p>{externalLinks.length ? <div className={styles.links}>{externalLinks.map(item => <a key={item.href} className={styles.link} href={item.href} target="_blank" rel="noopener noreferrer">{item.label}<span className="visually-hidden"> (opens in a new tab)</span></a>)}</div> : null}</div><dl><div><dt>Industry</dt><dd>{project.industry}</dd></div>{project.year ? <div><dt>Year</dt><dd>{project.year}</dd></div> : null}{project.role ? <div><dt>Role</dt><dd>{project.role}</dd></div> : null}<div className={styles.metaWide}><dt>Scope</dt><dd>{project.scope}</dd></div>{project.stack?.length ? <div className={styles.metaWide}><dt>Stack</dt><dd>{project.stack.join(" · ")}</dd></div> : null}</dl></div>
    </header>
    <div className="container">{placement === "hero" && project.introVideo ? <div className={styles.heroFilm}><ProjectIntroduction project={project} context="hero" /></div> : <figure className={`${styles.cover} ${hero.height > hero.width * 2 ? styles.tallCover : ""}`} style={hero.height > hero.width * 2 ? { maxWidth: hero.width } : undefined}><button type="button" data-lightbox-src={hero.src} data-lightbox-alt={hero.alt} aria-label={`Inspect full image: ${hero.alt}`}><Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} sizes="90vw" priority /></button></figure>}<p className={styles.overview}>{project.introduction}</p>{placement === "after-overview" ? <ProjectIntroduction project={project} /> : null}</div>
    <div className={styles.sections}>{project.sections.map((section, index) => {
      const portrait = section.image && section.image.height > section.image.width * 1.5;
      const hasMedia = section.image || section.gallery?.length;
      const layout = portrait ? styles.portrait : hasMedia ? styles.visual : styles.essay;
      const panel = hasMedia && index % 3 === 0 ? styles.panel : "";
      return <section className={`${styles.section} ${layout} ${panel}`} key={section.title}><div className={`container ${styles.sectionInner}`}><div className={styles.text}><h2>{section.title}</h2><div>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></div>{section.image ? <figure className={index % 2 ? styles.offset : ""} style={portrait ? { maxWidth: Math.min(section.image.width, 420) } : undefined}><button type="button" data-lightbox-src={section.image.src} data-lightbox-alt={section.image.alt} aria-label={`Inspect full image: ${section.image.alt}`}><Image src={section.image.src} alt={section.image.alt} width={section.image.width} height={section.image.height} sizes={portrait ? "(max-width: 760px) 80vw, 420px" : "90vw"} loading="lazy" /></button></figure> : null}{section.gallery?.length ? <div className={styles.gallery} data-count={section.gallery.length}>{section.gallery.map(image => <figure key={image.src}><button type="button" data-lightbox-src={image.src} data-lightbox-alt={image.alt} data-lightbox-caption={image.caption} aria-label={`Inspect full image: ${image.caption || image.alt}`}><Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 760px) 90vw, 44vw" style={{ maxWidth: image.width }} loading="lazy" /></button>{image.caption ? <figcaption>{image.caption}</figcaption> : null}</figure>)}</div> : null}{section.analyticsEvidence?.length ? <AnalyticsEvidencePanels items={section.analyticsEvidence} /> : null}{placement === index ? <div className={styles.chapterFilm}><ProjectIntroduction project={project} /></div> : null}</div></section>;
    })}</div>
    <div className="container"><VerifiedResults results={project.results} />{project.evidenceNote ? <p className={styles.evidence}>{project.evidenceNote}</p> : null}</div>
    <ProjectArchive project={project} />
  </article></CaseLightbox>;
}
