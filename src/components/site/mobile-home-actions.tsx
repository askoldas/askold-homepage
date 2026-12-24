"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "./arrow-up-right";
import styles from "./mobile-home-actions.module.css";

export function MobileHomeActions() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const inquiry = document.querySelector("[data-page-inquiry]");
    const footer = document.querySelector("footer");
    const targets = [inquiry, footer].filter((el): el is Element => Boolean(el));
    if (!targets.length) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setHidden(visible.size > 0);
      },
      { threshold: 0.15 },
    );
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={styles.bar}
      aria-label="Project actions"
      data-hidden={hidden || undefined}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
    >
      <Link className={styles.primary} href="/#contact">
        Let&apos;s talk <ArrowUpRight />
      </Link>
      <Link className={styles.secondary} href="/work">
        View work <ArrowUpRight />
      </Link>
    </nav>
  );
}
