"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { kindergarten as k, SECTIONS, waLink, type Lang, type SectionId } from "@/config/kindergarten";
import { ui } from "@/i18n/ui";
import { setA11y, setLang, useA11y, useLang, type A11yLevel } from "@/lib/prefs";
import { goTo, useActiveSection } from "@/lib/scroll";
import { OrangeSlice } from "./decor/Decor";
import Art from "./ui/Art";
import Icon from "./ui/Icon";

const menuArt: Record<(typeof SECTIONS)[number], string> = {
  about: "tangerine",
  groups: "chick",
  clubs: "notes",
  gallery: "palette",
  parents: "hearts",
  documents: "folder",
  contacts: "pin",
};

function Logo({ onClick, label }: { onClick: (e: MouseEvent) => void; label: string }) {
  return (
    <a href="#home" onClick={onClick} aria-label={`${k.brand}. ${label}`} className="flex shrink-0 items-center gap-1.5 !no-underline desk:gap-2">
      <OrangeSlice withRays spin className="h-9 w-9 min-[400px]:h-11 min-[400px]:w-11 desk:h-[3.2rem] desk:w-[3.2rem]" />
      <span className="font-display text-[1.12rem] font-extrabold leading-none text-ink min-[400px]:text-[1.3rem] desk:text-[1.65rem]">
        Айшабибі<span className="text-rust">К</span>
      </span>
    </a>
  );
}

function LangSwitch({ lang }: { lang: Lang }) {
  return (
    <div role="group" aria-label={ui[lang].common.language} className="flex shrink-0 items-center rounded-full bg-peach p-0.5 min-[400px]:p-1">
      {(["kk", "ru"] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          aria-label={code === "kk" ? "Қазақша" : "Русский"}
          onClick={() => setLang(code)}
          className={`relative grid h-9 min-w-9 place-items-center rounded-full px-1.5 text-[0.86rem] font-bold transition-colors desk:h-8 ${
            lang === code ? "bg-ink text-white" : "text-ink hover:bg-white/60"
          }`}
        >
          {code === "kk" ? "KZ" : "RU"}
        </button>
      ))}
    </div>
  );
}

function A11yBar({ lang, level }: { lang: Lang; level: A11yLevel }) {
  const t = ui[lang].a11y;
  return (
    <div role="region" aria-label={t.panel} className="border-b-[3px] border-black bg-white text-black">
      <div className="wrap flex flex-wrap items-center gap-x-5 gap-y-2 py-2">
        <span className="flex items-center gap-2 font-bold">
          <Icon name="eye" className="h-6 w-6" /> {t.size}
        </span>
        <div role="group" aria-label={t.size} className="flex gap-2">
          {([1, 2, 3] as const).map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={level === n}
              aria-label={`${t.size}: ${n}`}
              onClick={() => setA11y(n)}
              className={`grid h-12 w-12 place-items-center border-[3px] border-black font-bold ${level === n ? "bg-black text-white" : "bg-white"}`}
              style={{ fontSize: 14 + n * 5 }}
            >
              A
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setA11y(0)} className="min-h-12 border-[3px] border-black bg-[#ffd400] px-4 font-bold">
          {t.off}
        </button>
      </div>
    </div>
  );
}

export default function Header() {
  const lang = useLang();
  const level = useA11y();
  const active = useActiveSection();
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const t = ui[lang];

  // Отступ разделов всегда равен фактической высоте шапки
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const sync = () => document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      burger.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setMenu(false);
    };
    const wide = matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && !document.documentElement.dataset.a11y && setMenu(false);
    wide.addEventListener("change", onWide);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      wide.removeEventListener("change", onWide);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

  const go = (id: SectionId) => (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setMenu(false);
    goTo(id);
  };

  return (
    <>
      {level > 0 && <A11yBar lang={lang} level={level} />}
      <header ref={ref} id="site-header" className="sticky top-0 z-50 bg-cream">
        <div className="wrap flex h-[4.25rem] items-center justify-between gap-1.5 max-[399px]:px-3 desk:max-w-[88rem] desk:gap-[clamp(0.3rem,1vw,1rem)] desk:px-6">
          <Logo onClick={go("home")} label={t.common.toHome} />

          <nav aria-label={t.common.menu} className="hidden desk:block">
            <ul className="flex items-center">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={go(id)}
                    aria-current={active === id ? "true" : undefined}
                    className="relative block whitespace-nowrap px-[0.56rem] py-2 text-[0.97rem] font-semibold text-ink transition-colors hover:text-[#B4470A]"
                  >
                    {active === id && (
                      <motion.span layoutId="nav-active" transition={{ duration: 0.25 }} className="absolute inset-0 -z-0 bg-sun" style={{ borderRadius: "1.4rem 0.9rem 1.5rem 0.8rem / 1rem 1.4rem 0.9rem 1.3rem" }} />
                    )}
                    <span className="relative">{t.nav[id]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 min-[400px]:gap-2">
            <LangSwitch lang={lang} />
            <button
              type="button"
              onClick={() => setA11y(level ? 0 : 1)}
              aria-pressed={level > 0}
              aria-label={t.a11y.on}
              title={t.a11y.on}
              className="blobby grid h-11 w-11 place-items-center bg-butter text-ink transition-colors hover:bg-sun max-[359px]:hidden"
            >
              <Icon name="eye" className="h-[1.45rem] w-[1.45rem]" />
            </button>
            <a href={waLink(t.wa.ask)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="btn btn-leaf !hidden !min-h-[2.6rem] !px-4 desk:!inline-flex">
              <Icon name="whatsapp" /> <span className="max-[1180px]:hidden">WhatsApp</span>
            </a>
            <button
              ref={burger}
              type="button"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? t.common.closeMenu : t.common.openMenu}
              onClick={() => setMenu((v) => !v)}
              className="blobby grid h-11 w-11 place-items-center bg-orange text-ink desk:hidden"
            >
              <Icon name={menu ? "close" : "menu"} className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Волнистый нижний край шапки */}
        <svg viewBox="0 0 1440 12" preserveAspectRatio="none" aria-hidden="true" className="decor pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] h-2 w-full">
          <path d="M0 0h1440v5c-60 8-120 8-180 0s-120-8-180 0-120 8-180 0-120-8-180 0-120 8-180 0-120-8-180 0-120 8-180 0S60-3 0 5z" fill="#FFFBF4" />
        </svg>

        <AnimatePresence>
          {menu && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain rounded-b-[2.5rem_1.6rem] bg-cream pb-6 pt-3 shadow-[0_1.5rem_2rem_-1rem_rgb(117_62_32/0.45)] desk:hidden"
            >
              <nav aria-label={t.common.menu} className="wrap">
                <ul className="grid gap-x-3 sm:grid-cols-2">
                  {SECTIONS.map((id, i) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={go(id)}
                        aria-current={active === id ? "true" : undefined}
                        className={`flex min-h-12 items-center gap-3 px-3 py-1 font-display text-[1.2rem] font-semibold text-ink ${active === id ? "pebble bg-sun" : ""}`}
                      >
                        <Art name={menuArt[id]} eager className={`w-9 shrink-0 ${i % 2 ? "rotate-6" : "-rotate-6"}`} />
                        {t.nav[id]}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 grid gap-3 min-[360px]:grid-cols-2">
                  <a href={waLink(t.wa.ask)} target="_blank" rel="noopener noreferrer" className="btn btn-leaf">
                    <Icon name="whatsapp" /> WhatsApp
                  </a>
                  <a href={k.phoneHref} className="btn btn-orange !px-3">
                    <Icon name="phone" /> {t.contacts.call}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMenu(false);
                    setA11y(level ? 0 : 1);
                  }}
                  className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 font-semibold text-ink underline underline-offset-4"
                >
                  <Icon name="eye" /> {level ? t.a11y.off : t.a11y.on}
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
