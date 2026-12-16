"use client";

import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import type { SectionId } from "@/config/kindergarten";
import { ui } from "@/i18n/ui";
import { useA11y, useLang } from "@/lib/prefs";
import { goTo } from "@/lib/scroll";
import { ClipDefs } from "./ui/Shape";
import Header from "./Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Groups from "./sections/Groups";
import Clubs from "./sections/Clubs";
import Gallery from "./sections/Gallery";
import ParentsSection from "./sections/ParentsSection";
import Documents from "./sections/Documents";
import Contacts from "./sections/Contacts";

export default function Site() {
  const lang = useLang();
  const a11y = useA11y();

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    delete root.dataset.boot;
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (a11y) root.dataset.a11y = String(a11y);
    else delete root.dataset.a11y;
  }, [a11y]);

  // Прямая ссылка на раздел: выравниваем ещё раз, когда загрузились шрифты и известна высота шапки
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1)) as SectionId;
    if (!id) return;
    let touched = false;
    const mark = () => (touched = true);
    window.addEventListener("wheel", mark, { once: true, passive: true });
    window.addEventListener("touchstart", mark, { once: true, passive: true });
    document.fonts.ready.then(() => {
      if (!touched) requestAnimationFrame(() => goTo(id, false));
    });
  }, []);

  return (
    <MotionConfig reducedMotion={a11y ? "always" : "user"}>
      <a
        href="#about"
        className="btn btn-orange fixed left-3 top-3 z-[100] -translate-y-24 focus:translate-y-0"
      >
        {ui[lang].common.skip}
      </a>
      <ClipDefs />
      <Header />
      <main>
        <Hero />
        <About />
        <Groups />
        <Clubs />
        <Gallery />
        <ParentsSection />
        <Documents />
        <Contacts />
      </main>
    </MotionConfig>
  );
}
