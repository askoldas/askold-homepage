import Image from "next/image";
import Link from "next/link";
import { getProject } from "@/content/projects";
import styles from "./featured-project.module.css";

export function FeaturedProject() {
  const project = getProject("ilab")!;
  return <section className="featured-project container" aria-labelledby="featured-heading">
    <div className="section-intro"><h2 id="featured-heading">Built around<br />the real business.</h2><div><h3>{project.title}</h3><p>{project.summary}</p></div></div>
    <div className={styles.composition}>
      <Link className={styles.main} href="/work/ilab" aria-label="Explore the iLab repair website case study"><Image data-home-reveal="main" src={project.cover.src} alt={project.cover.alt} width={1440} height={1000} sizes="(max-width: 760px) calc(100vw - 48px), 75vw" /></Link>
      <Link className={styles.shop} href="/work/ilab" aria-label="Explore the iLab parts catalog case study"><Image data-home-reveal="shop" src="/media/work/ilab-shop.webp" alt="iLab repair-parts shop and product catalog" width={1440} height={1000} sizes="(max-width: 760px) 78vw, 40vw" /></Link>
    </div>
    <div className={styles.proofBand}>
      <div className="feature-note"><p>ilab.lv &amp; shop.ilab.lv · React, custom e-commerce and a Firestore-driven admin panel.</p><p>Two focused domains built around repair services and parts commerce.</p></div>
      <dl className={styles.proofMetrics} aria-label="Verified iLab results">
        <div><dt>Mobile PageSpeed</dt><dd>96 / 100</dd></div>
        <div><dt>Ahrefs Site Health</dt><dd>99 / 100</dd></div>
        <div><dt>Active users YoY</dt><dd>+270%</dd></div>
      </dl>
    </div>
    <Link className={`button-gold ${styles.caseAction}`} href="/work/ilab">Explore the iLab case study</Link>
  </section>;
}
