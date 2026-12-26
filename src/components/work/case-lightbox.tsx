"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import styles from "./case-lightbox.module.css";

interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
}

export function CaseLightbox({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<LightboxItem[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setActiveIndex(null);
  }, []);

  const step = useCallback(
    (delta: number) => {
      setActiveIndex(current => {
        if (current === null || items.length < 2) return current;
        return (current + delta + items.length) % items.length;
      });
    },
    [items.length],
  );

  const handleRootClick = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    const trigger = target?.closest<HTMLButtonElement>("button[data-lightbox-src]");
    if (!trigger || !rootRef.current) return;

    const triggers = Array.from(rootRef.current.querySelectorAll<HTMLButtonElement>("button[data-lightbox-src]"));
    const nextItems: LightboxItem[] = triggers.map(button => ({
      src: button.dataset.lightboxSrc || "",
      alt: button.dataset.lightboxAlt || "",
      caption: button.dataset.lightboxCaption || undefined,
    }));
    const index = triggers.indexOf(trigger);
    if (index < 0) return;

    setItems(nextItems);
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
      shellRef.current?.focus();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, step]);

  const current = activeIndex !== null ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  return (
    <div ref={rootRef} onClick={handleRootClick} className={styles.root}>
      {children}
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={current ? `Expanded view: ${current.caption || current.alt}` : "Expanded image view"}
        onCancel={event => {
          event.preventDefault();
          close();
        }}
        onClick={event => {
          if (event.target === dialogRef.current) close();
        }}
      >
        {current ? (
          <div ref={shellRef} tabIndex={-1} className={styles.shell}>
            <div className={styles.toolbar}>
              <span className={styles.counter}>
                {String((activeIndex ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <div className={styles.actions}>
                {hasMultiple ? (
                  <>
                    <button type="button" className={styles.control} onClick={() => step(-1)} aria-label="Previous image">
                      ← Prev
                    </button>
                    <button type="button" className={styles.control} onClick={() => step(1)} aria-label="Next image">
                      Next →
                    </button>
                  </>
                ) : null}
                <button type="button" className={styles.close} onClick={close} aria-label="Close expanded view">
                  Close ×
                </button>
              </div>
            </div>
            <figure className={styles.stage}>
              {/* Native img keeps full-resolution inspection crisp inside the modal without forcing layout reflow. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={current.src} alt={current.alt} className={styles.image} />
              {current.caption || current.alt ? (
                <figcaption className={styles.caption}>{current.caption || current.alt}</figcaption>
              ) : null}
            </figure>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
