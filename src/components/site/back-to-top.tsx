"use client";

export function BackToTop({ className }: { className?: string }) {
  function scrollToTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }
  return (
    <button type="button" className={className} onClick={scrollToTop} aria-label="Scroll back to top">
      Top <span aria-hidden="true">↑</span>
    </button>
  );
}
