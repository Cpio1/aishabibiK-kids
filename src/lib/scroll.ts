"use client";

import { animate } from "framer-motion";
import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "@/config/kindergarten";

const headerHeight = () => document.getElementById("site-header")?.offsetHeight ?? 0;

const reduced = () =>
  document.documentElement.dataset.a11y !== undefined || matchMedia("(prefers-reduced-motion: reduce)").matches;

let stop: (() => void) | undefined;

/** Переход к разделу за 300 мс с учётом фактической высоты шапки. */
export function goTo(id: SectionId, updateHash = true) {
  const el = document.getElementById(id);
  if (!el) return;
  stop?.();
  const root = document.documentElement;
  const from = window.scrollY;
  const to = () =>
    id === "home"
      ? 0
      : Math.min(el.getBoundingClientRect().top + window.scrollY - headerHeight(), root.scrollHeight - window.innerHeight);

  const finish = () => {
    window.scrollTo(0, Math.round(to()));
    root.style.scrollSnapType = "";
    removeCancel();
    stop = undefined;
  };
  const cancel = () => {
    controls.stop();
    root.style.scrollSnapType = "";
    removeCancel();
    stop = undefined;
  };
  const removeCancel = () => {
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
  };

  if (updateHash) history.pushState(null, "", id === "home" ? location.pathname + location.search : `#${id}`);
  el.focus({ preventScroll: true });

  root.style.scrollSnapType = "none"; // привязка не должна мешать анимации
  if (reduced()) return finish();
  const target = to();
  stop = cancel;
  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });
  const controls = animate(from, target, {
    duration: 0.3,
    ease: [0.3, 0, 0.2, 1],
    onUpdate: (y) => window.scrollTo(0, y),
    onComplete: finish,
  });
}

/** Раздел, который сейчас занимает экран. */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = headerHeight() + (window.innerHeight - headerHeight()) * 0.4;
      let current: SectionId = "home";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = "contacts";
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return active;
}
