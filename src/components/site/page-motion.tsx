"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./page-motion.module.css";

export function PageMotion() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = document.getElementById("main-content");
    if (!main) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    const ctx = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        let disposed = false;
        let refreshTimer: ReturnType<typeof setTimeout> | undefined;

        // 1. Scrubbed 2px gold reading-progress hairline along the header edge
        if (progressRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.15,
              },
            },
          );
        }

        // 2. Editorial opening entrance for above-the-fold header elements
        const header = main.querySelector<HTMLElement>("header");
        if (header) {
          const heroNodes = Array.from(
            header.querySelectorAll<HTMLElement>("h1, h1 + p, nav.breadcrumbs, dl, figure, p"),
          ).filter((el, idx, arr) => {
            if (arr.indexOf(el) !== idx) return false;
            const rect = el.getBoundingClientRect();
            return rect.top < window.innerHeight * 0.98 && !el.closest("dl > div");
          });
          if (heroNodes.length) {
            gsap.fromTo(
              heroNodes.slice(0, 6),
              { y: 20, opacity: 0.01 },
              {
                y: 0,
                opacity: 1,
                duration: 0.66,
                stagger: 0.06,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          }
        }

        // 3. Choreographed scroll reveals for sections & blocks below the initial fold
        const revealCandidates = Array.from(
          main.querySelectorAll<HTMLElement>(
            "section h2, section figure, section article, section ol > li, section dl",
          ),
        ).filter(el => {
          if (el.closest("header") || el.closest("details") || el.closest("dialog")) return false;
          const rect = el.getBoundingClientRect();
          return rect.height > 20 && rect.top > window.innerHeight * 0.92;
        });

        // Exclude nested elements whose ancestor is already being animated to avoid double motion
        const targets = revealCandidates.filter(
          el => !revealCandidates.some(other => other !== el && other.contains(el)),
        );

        if (targets.length) {
          gsap.set(targets, { y: 26, opacity: 0.08 });
          ScrollTrigger.batch(targets, {
            start: "top 90%",
            once: true,
            onEnter: batch => {
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.64,
                stagger: 0.065,
                ease: "power2.out",
                overwrite: "auto",
                clearProps: "transform,opacity",
              });
            },
          });
        }

        // 4. Subtle scrubbed vertical parallax drift on showcase media containers (zero crop/edge gap)
        const parallaxFigures = Array.from(
          main.querySelectorAll<HTMLElement>("section figure"),
        ).filter(fig => {
          if (fig.closest("details") || fig.closest("dialog") || fig.closest("[aria-label='Analytics evidence']")) return false;
          const rect = fig.getBoundingClientRect();
          const aspect = rect.width && rect.height ? rect.height / rect.width : 1;
          return rect.width >= 320 && aspect <= 1.65;
        });

        parallaxFigures.forEach(fig => {
          const mediaChild = fig.querySelector<HTMLElement>("button, img, a");
          if (!mediaChild) return;
          gsap.fromTo(
            mediaChild,
            { y: 14 },
            {
              y: -14,
              ease: "none",
              scrollTrigger: {
                trigger: fig,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        });

        // 5. Keep ScrollTrigger synced on layout/filter changes and ensure no filtered card stays hidden
        const scheduleRefresh = () => {
          if (disposed) return;
          clearTimeout(refreshTimer);
          refreshTimer = setTimeout(() => {
            if (!disposed && document.body.style.position !== "fixed") {
              ScrollTrigger.refresh();
            }
          }, 120);
        };

        const resizeObserver = new ResizeObserver(scheduleRefresh);
        resizeObserver.observe(main);

        const mutationObserver = new MutationObserver(() => {
          main.querySelectorAll<HTMLElement>("[style*='opacity']").forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
              gsap.to(el, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out", clearProps: "transform,opacity" });
            }
          });
          scheduleRefresh();
        });
        mutationObserver.observe(main, { childList: true, subtree: true });

        void document.fonts.ready.then(scheduleRefresh);

        return () => {
          disposed = true;
          clearTimeout(refreshTimer);
          resizeObserver.disconnect();
          mutationObserver.disconnect();
          gsap.set(targets, { clearProps: "transform,opacity" });
          parallaxFigures.forEach(fig => {
            const mediaChild = fig.querySelector<HTMLElement>("button, img, a");
            if (mediaChild) gsap.set(mediaChild, { clearProps: "transform" });
          });
        };
      });
    }, main);

    return () => {
      media.revert();
      ctx.revert();
    };
  }, [pathname]);

  return <div ref={progressRef} className={styles.progressBar} aria-hidden="true" />;
}
