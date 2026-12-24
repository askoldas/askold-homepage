"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CaseProject } from "@/content/projects";
import { workCategories } from "@/content/work-categories";
import type { WorkCategoryId } from "@/types/project";
import styles from "@/app/work/page.module.css";

function parseCategory(search: string): WorkCategoryId {
  const value = new URLSearchParams(search).get("discipline");
  const matched = workCategories.find(item => item.id === value);
  return matched ? matched.id : "all";
}

export function WorkCollection({ projects }: { projects: readonly CaseProject[] }) {
  const [active, setActive] = useState<WorkCategoryId>("all");

  useEffect(() => {
    const sync = () => setActive(parseCategory(window.location.search));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function selectCategory(id: WorkCategoryId, event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (id === active) return;
    setActive(id);
    const url = id === "all" ? "/work" : `/work?discipline=${id}`;
    window.history.replaceState(window.history.state, "", url);
  }

  const selected = active === "all"
    ? projects
    : projects.filter(project => project.categories.includes(active));
  const flagship = selected.find(project => project.id === "ilab");
  const collection = selected.filter(project => project.id !== flagship?.id);

  return (
    <section className={`container ${styles.index}`} id="project-index" aria-label="Project collection">
      <nav className={styles.navigation} aria-label="Project categories">
        {workCategories.map(item => {
          const count = item.id === "all"
            ? projects.length
            : projects.filter(project => project.categories.includes(item.id as Exclude<WorkCategoryId, "all">)).length;
          return (
            <a
              key={item.id}
              href={item.id === "all" ? "/work#project-index" : `/work?discipline=${item.id}#project-index`}
              aria-current={active === item.id ? "page" : undefined}
              onClick={event => selectCategory(item.id, event)}
            >
              <span>{item.title}</span>
              <span className={styles.count}>{count}</span>
            </a>
          );
        })}
      </nav>

      {flagship ? (
        <article className={styles.flagship}>
          <div className={styles.flagshipHeading}>
            <h2>{flagship.title}</h2>
            <p>{flagship.summary}</p>
          </div>
          <div className={styles.diptych}>
            <Link href="/work/ilab" aria-label="Explore the iLab service website">
              <Image src={flagship.cover.src} alt={flagship.cover.alt} width={1440} height={1000} sizes="(max-width: 760px) 90vw, 60vw" />
            </Link>
            <Link href="/work/ilab" aria-label="Explore the iLab parts catalog">
              <Image src="/media/work/ilab-shop.webp" alt="iLab repair-parts catalog and shop" width={1440} height={1000} sizes="(max-width: 760px) 75vw, 30vw" />
            </Link>
          </div>
          <div className={styles.flagshipCaption}>
            <p>{flagship.scope}</p>
            <Link href="/work/ilab">Explore the iLab case study</Link>
          </div>
        </article>
      ) : null}

      <ul className={styles.collection}>
        {collection.map(project => (
          <li key={project.id}>
            <Link href={`/work/${project.slug}`} className={styles.project}>
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                sizes="(max-width: 760px) 90vw, 60vw"
                loading="lazy"
                style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
              />
              <h2>{project.title}</h2>
              <p>{project.scope}</p>
            </Link>
          </li>
        ))}
      </ul>

      {!selected.length ? (
        <p className={styles.empty}>
          Explore <a href="/work" onClick={event => selectCategory("all", event)}>all selected projects</a>.
        </p>
      ) : null}
    </section>
  );
}
