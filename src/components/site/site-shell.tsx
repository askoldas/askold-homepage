import Link from "next/link";
import { ArrowUpRight } from "@/components/site/arrow-up-right";
import type { ReactNode } from "react";
import { Header } from "@/components/hero/signature-foundation";
import { ContactActions } from "@/components/contact/contact-actions";
import { BackToTop } from "@/components/site/back-to-top";
import { PageMotion } from "@/components/site/page-motion";
import styles from "./site-shell.module.css";

export function Footer({ homeActionBar = false }: { homeActionBar?: boolean }) {
  return (
    <footer className={styles.footer} data-home-actions={homeActionBar ? "true" : undefined}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.primary}>
          <div className={styles.identity}>
            <Link className={styles.wordmark} href="/" aria-label="ASKOLD.ME homepage">
              ASKOLD<span>.ME</span>
            </Link>
            <p className={styles.tagline}>Independent design engineering · Riga, Latvia</p>
          </div>
          <nav className={styles.nav} aria-label="Footer navigation">
            <Link href="/work">Work</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <a href="/CV.pdf" download>CV</a>
            <Link href="/#contact">Contact</Link>
          </nav>
        </div>

        <div className={styles.secondary}>
          <div className={styles.direct}>
            <a className={styles.email} href="mailto:makrikovas@gmail.com">
              <span>makrikovas@gmail.com</span>
              <span aria-hidden="true"><ArrowUpRight /></span>
            </a>
            <ContactActions className={styles.channels} phoneLabel="+371 28878495" />
          </div>
          <div className={styles.meta}>
            <p className={styles.copyright}>&copy; 2026 Askold Makrikov</p>
            <BackToTop className={styles.topButton} />
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="interior-site">
      <Header />
      <PageMotion />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  );
}

export function ContactInvitation({ title = "What would you like to build?" }: { title?: string }) {
  return (
    <section className="contact-invitation container">
      <h2>{title}</h2>
      <div>
        <p>Tell me about your business, your website and what you need next. We can start with a conversation.</p>
        <Link className="button-gold" href="/#contact">Discuss your project</Link>
        <a className="text-link" href="mailto:makrikovas@gmail.com">makrikovas@gmail.com</a>
      </div>
    </section>
  );
}
