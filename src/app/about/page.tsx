import Image from "next/image";
import Link from "next/link";
import {
  aboutWorkProof,
  aiWorkflow,
  career,
  education,
  expertise,
  independentPractice,
  languages,
  principles,
} from "@/content/about";
import { PageShell } from "@/components/site/site-shell";
import { PageInquiry } from "@/components/interior/page-inquiry";
import { ArrowUpRight } from "@/components/site/arrow-up-right";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "About Askold — independent design engineer",
  "Meet Askold Makrikov, an independent design engineer and visual identity designer in Riga. Over a decade connecting business reality, interface craft and custom web engineering.",
  "/about",
);

export default function AboutPage() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Askold Makrikov",
    url: `${siteOrigin}/about`,
    image: `${siteOrigin}/media/about/askold-portrait.webp`,
    jobTitle: "Independent design engineer and visual identity designer",
    homeLocation: { "@type": "City", name: "Riga, Latvia" },
    knowsLanguage: languages.map(language => language.code),
  };

  return (
    <PageShell>
      <div className={styles.page}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(person) }} />

        <header className={`container ${styles.hero}`}>
          <div className={styles.heroCopy}>
            <h1>
              Experience
              <br />
              meets curiosity.
            </h1>
            <p className={styles.heroLead}>
              I&apos;m Askold Makrikov, an independent design engineer and visual identity designer
              based in Riga, bringing brand direction, interface craft, and production code together
              for clients locally and remotely.
            </p>
            <p className={styles.heroMeta}>Riga, Latvia · Remote-ready · Independent since 2015</p>
            <div className={styles.heroActions}>
              <Link className="button-gold" href="/#contact">
                Start a project
              </Link>
              <a className={styles.inlineLink} href="/CV.pdf" download>
                Download CV (PDF)
              </a>
            </div>
          </div>

          <figure className={styles.portrait}>
            <div className={styles.portraitFrame}>
              <Image
                src="/media/about/askold-portrait.webp"
                alt="Archival childhood portrait of Askold Makrikov"
                width={840}
                height={1120}
                sizes="(max-width: 760px) 88vw, 420px"
                priority
              />
            </div>
            <figcaption>Curiosity started early.</figcaption>
          </figure>
        </header>

        <section className={`${styles.practice} ${styles.chapter}`} aria-labelledby="practice-heading">
          <div className="container">
            <div className={styles.practiceHeader}>
              <h2 id="practice-heading">
                Practical roots.
                <br />
                Creative craft.
              </h2>
              <div className={styles.practiceLead}>
                <p className={styles.practiceDates}>{independentPractice.dates}</p>
                <h3>{independentPractice.role}</h3>
                <p>{independentPractice.summary}</p>
                <ul className={styles.highlights}>
                  {independentPractice.highlights.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.proofStrip}>
              {aboutWorkProof.map(item => (
                <Link key={item.slug} href={`/work/${item.slug}`} className={styles.proofCard}>
                  <div className={styles.proofMedia}>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      sizes="(max-width: 760px) 90vw, 30vw"
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.proofText}>
                    <h4>{item.title}</h4>
                    <p>{item.caption}</p>
                  </div>
                </Link>
              ))}
            </div>

            <Link className={styles.inlineLink} href="/work">
              Explore all selected work <span aria-hidden="true"><ArrowUpRight /></span>
            </Link>
          </div>
        </section>

        <section className={`container ${styles.capabilities}`} aria-labelledby="capabilities-heading">
          <div className={styles.capabilitiesHeader}>
            <h2 id="capabilities-heading">
              Different skills.
              <br />
              One practice.
            </h2>
            <p>
              Working directly with one person means visual identity, interface design, and code
              stay aligned from the first sketch to launch.
            </p>
          </div>

          <div className={styles.capabilitiesSplit}>
            <div className={styles.principlesColumn}>
              <h3 className={styles.columnLabel}>How I work</h3>
              <ul className={styles.principlesList}>
                {principles.map(item => (
                  <li key={item.title}>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.expertiseColumn}>
              <h3 className={styles.columnLabel}>Disciplines &amp; tools</h3>
              <div className={styles.expertiseList}>
                {expertise.map(item => (
                  <article key={item.title} className={styles.expertiseItem}>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                    <p className={styles.tools}>{item.tools}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.aiWorkflow}>
            <div className={styles.aiHeader}>
              <h3>{aiWorkflow.heading}</h3>
              <p>{aiWorkflow.lead}</p>
            </div>
            <div className={styles.aiGrid}>
              {aiWorkflow.pillars.map(pillar => (
                <article key={pillar.title} className={styles.aiCard}>
                  <h4>{pillar.title}</h4>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
            <div className={styles.aiLinks}>
              <Link className={styles.inlineLink} href="/services#ai-integration">
                Explore AI integration &amp; automation <span aria-hidden="true"><ArrowUpRight /></span>
              </Link>
              <Link className={styles.inlineLink} href="/work/infoman">
                See automated data platform (Info Man) <span aria-hidden="true"><ArrowUpRight /></span>
              </Link>
            </div>
          </div>
        </section>

        <section className={`${styles.background} ${styles.chapter}`} aria-labelledby="background-heading">
          <div className="container">
            <header className={styles.sectionHeading}>
              <h2 id="background-heading">
                Selected
                <br />
                background.
              </h2>
              <p>
                Selected roles in design engineering, web development, digital marketing, and
                business operations that shape how I build real commercial products.
              </p>
            </header>

            <ol className={styles.timeline}>
              {career.map(item => (
                <li key={`${item.role}-${item.dates}`}>
                  <p className={styles.dates}>{item.dates}</p>
                  <div>
                    <h3>{item.role}</h3>
                    <p className={styles.organization}>
                      {item.organization} · {item.location}
                    </p>
                    <ul>
                      {item.responsibilities.map(responsibility => (
                        <li key={responsibility}>{responsibility}</li>
                      ))}
                    </ul>
                    {item.caseSlug ? (
                      <Link className={`${styles.inlineLink} ${styles.timelineLink}`} href={`/work/${item.caseSlug}`}>
                        {item.caseLabel || "Read case study"} <span aria-hidden="true"><ArrowUpRight /></span>
                      </Link>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>

            <div className={styles.educationBlock}>
              <h3>Education &amp; training</h3>
              <ul className={styles.educationGrid}>
                {education.map(item => (
                  <li key={item.title}>
                    <p className={styles.educationDates}>{item.dates}</p>
                    <h4>{item.title}</h4>
                    <p>
                      {item.institution} · {item.location}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={`${styles.profile} ${styles.chapter}`} aria-labelledby="profile-heading">
          <div className={`container ${styles.profileComposition}`}>
            <h2 id="profile-heading">
              In Riga.
              <br />
              Within reach.
            </h2>
            <div className={styles.profileDetails}>
              <dl>
                <div>
                  <dt>Location</dt>
                  <dd>Riga, Latvia · Remote-ready</dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>{languages.map(language => language.name).join(", ")}</dd>
                </div>
              </dl>
              <a className={styles.inlineLink} href="/CV.pdf" download>
                Download full CV (PDF)
              </a>
            </div>
          </div>
        </section>

        <PageInquiry flush />
      </div>
    </PageShell>
  );
}
