import type { Attachment } from "svelte/attachments";

// Plays an element's CSS entrance animation (e.g. `motion-safe:animate-rise`)
// when it scrolls into view, instead of on page load.
//
// The server-rendered markup stays fully visible, so content shows without
// JS. On mount, elements already on screen keep their load animation.
// Elements below the fold are hidden and replay the animation when they
// enter the viewport. Elements that enter together are staggered.

const STAGGER_MS = 80;

let observer: IntersectionObserver | undefined;

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          const el = entry.target as HTMLElement;
          observer!.unobserve(el);
          el.style.animationDelay = `${i * STAGGER_MS}ms`;
          el.style.removeProperty("opacity");
          // Restart the animation: it already ran, off screen, on load.
          el.style.animationName = "none";
          void el.offsetWidth;
          el.style.removeProperty("animation-name");
        });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  return observer;
}

export const reveal: Attachment<HTMLElement> = (el) => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (el.getBoundingClientRect().top < innerHeight) return;

  el.style.opacity = "0";
  getObserver().observe(el);

  return () => observer?.unobserve(el);
};
