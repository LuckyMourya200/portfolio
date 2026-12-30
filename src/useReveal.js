import { useEffect, useRef } from "react";

export default function useReveal(index) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top <= window.innerHeight) return;

    const delayMs = index * 80;
    let fallbackTimer = null;

    const clearDelay = () => {
      el.style.transitionDelay = "";
      el.removeEventListener("transitionend", handleEnd);
      el.removeEventListener("transitioncancel", handleEnd);
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
    };

    const handleEnd = (e) => {
      if (e.target !== el) return;
      clearDelay();
    };

    el.style.transitionDelay = `${delayMs}ms`;
    el.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          delete el.dataset.reveal;
          el.addEventListener("transitionend", handleEnd);
          el.addEventListener("transitioncancel", handleEnd);
          fallbackTimer = window.setTimeout(clearDelay, delayMs + 500);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => {
      delete el.dataset.reveal;
      clearDelay();
      observer.disconnect();
    };
  }, [index]);

  return ref;
}
