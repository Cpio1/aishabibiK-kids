"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import { kindergarten as k, waLink, type L10n } from "@/config/kindergarten";
import { parentsCopy, type ParentsCopy } from "@/i18n/parents";
import { ui } from "@/i18n/ui";
import { useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";
import { Divider, Leaf, OrangeSlice, Star } from "../decor/Decor";
import Art from "../ui/Art";
import Heading from "../ui/Heading";
import Icon from "../ui/Icon";
import Modal from "../ui/Modal";
import { Fill } from "../ui/Shape";

const TABS = ["adaptation", "home", "rules"] as const;
type Tab = (typeof TABS)[number];
const tabArt: Record<Tab, string> = { adaptation: "hug", home: "house", rules: "clock" };

const EXTRAS = ["admission", "papers", "schedule", "faq"] as const;
type Extra = (typeof EXTRAS)[number];
const extraLook: Record<Extra, { art: string; cls: string }> = {
  admission: { art: "school", cls: "bg-peach rounded-[2.2rem_1rem_2rem_1.2rem]" },
  papers: { art: "page", cls: "bg-butter rounded-[1.1rem_2.2rem_1.3rem_2rem]" },
  schedule: { art: "sunface", cls: "bg-sprout rounded-[2.4rem_0.8rem_2.4rem_0.8rem]" },
  faq: { art: "speech", cls: "bg-peach rounded-[1.2rem_2rem_1rem_2.2rem]" },
};

const swap = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.18 },
};

/** Стрелки, Home и End переключают вкладки. */
function moveTab(e: KeyboardEvent<HTMLElement>, i: number, n: number, select: (i: number) => void) {
  const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  const to = (next + n) % n;
  select(to);
  e.currentTarget.parentElement?.querySelectorAll<HTMLElement>('[role="tab"]')[to]?.focus();
}

function Accordion({ items }: { items: { title: string; text: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul>
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={i} className="border-b-2 border-dotted border-apricot last:border-0">
            <h4>
              <button
                type="button"
                id={`topic-${i}`}
                aria-expanded={on}
                aria-controls={`topic-${i}-text`}
                onClick={() => setOpen(on ? null : i)}
                className="flex min-h-11 w-full items-center gap-3 py-2 text-left font-body text-[1.06rem] font-bold leading-snug text-ink desk:py-1.5 desk:text-[1.1rem]"
              >
                <OrangeSlice className={`h-7 w-7 shrink-0 transition-transform duration-200 ${on ? "rotate-90" : ""}`} />
                <span className="flex-1">{it.title}</span>
                <Icon name="down" className={`h-5 w-5 transition-transform duration-200 ${on ? "rotate-180" : ""}`} />
              </button>
            </h4>
            <motion.div
              id={`topic-${i}-text`}
              role="region"
              aria-labelledby={`topic-${i}`}
              initial={false}
              animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0, visibility: on ? "visible" : "hidden" }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden"
            >
              <p className="pb-3 pl-10 desk:pr-8">{it.text}</p>
            </motion.div>
          </li>
        );
      })}
    </ul>
  );
}

/** От ростка до апельсина: три темпа привыкания. */
function Adaptation({ t }: { t: ParentsCopy["adaptation"] }) {
  const [pace, setPace] = useState(0);
  const p = t.paces[pace];
  return (
    <div className="grid gap-8 desk:grid-cols-[1.02fr_1fr] desk:gap-12">
      <div>
        <h3 id="pace-title" className="text-[1.35rem] desk:text-[1.5rem]">{t.question}</h3>
        <div role="tablist" aria-labelledby="pace-title" className="mt-3 grid grid-cols-3 items-start gap-1 desk:gap-3">
          {t.paces.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`pace-${x.id}`}
              aria-selected={pace === i}
              aria-controls="pace-panel"
              tabIndex={pace === i ? 0 : -1}
              onClick={() => setPace(i)}
              onKeyDown={(e) => moveTab(e, i, 3, setPace)}
              className="relative flex flex-col items-center px-1 pb-2 pt-1 text-center font-bold leading-tight text-ink"
            >
              <span className="relative grid h-[5.2rem] w-[5.2rem] place-items-center desk:h-[5.3rem] desk:w-[5.3rem]">
                {pace === i && (
                  <motion.span layoutId="pace-active" transition={{ duration: 0.25 }} className="absolute inset-0">
                    <Fill shape="sun" color="#FFD65C" />
                  </motion.span>
                )}
                <Art name={x.art} className={`relative transition-[width] duration-200 ${pace === i ? "w-[66%]" : "w-[62%] opacity-90"}`} />
              </span>
              <span className={`mt-1 text-[0.95rem] desk:text-[1.05rem] ${pace === i ? "underline decoration-orange decoration-[3px] underline-offset-4" : ""}`}>{x.name}</span>
            </button>
          ))}
        </div>
        <div id="pace-panel" role="tabpanel" aria-labelledby={`pace-${p.id}`} className="plain relative mt-2 px-7 py-6 desk:min-h-[12.6rem] desk:px-10 desk:py-6">
          <Fill shape="puddle" color="#FFE9C9" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.id} {...swap} className="relative">
              <p className="font-semibold text-ink">{p.text}</p>
              <ul className="mt-2 space-y-1.5">
                {p.tips.map((tip) => (
                  <li key={tip} className="relative pl-8 leading-snug">
                    <Leaf className="left-0 top-1 w-6" />
                    {tip}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div>
        <Accordion items={t.topics} />
        <p className="mt-4 bg-sprout/70 px-6 py-3 text-[0.99rem] leading-snug text-ink [border-radius:1.2rem_2.4rem_1.4rem_2.6rem/2rem_1.4rem_2.2rem_1.6rem]">{t.note}</p>
      </div>
    </div>
  );
}

const homeShapes: { shape: ShapeName; color: string }[] = [
  { shape: "blobA", color: "#FFD65C" },
  { shape: "cookie", color: "#FFD9A8" },
  { shape: "drop", color: "#CFE0A4" },
  { shape: "flower", color: "#FFC27A" },
  { shape: "egg", color: "#FFE08A" },
  { shape: "puff", color: "#FFD9A8" },
];

function LeaveHome({ t }: { t: ParentsCopy["home"] }) {
  return (
    <div className="grid items-center gap-8 desk:grid-cols-[18.5rem_1fr] desk:gap-12">
      <div className="plain relative px-12 pb-9 pt-9 text-center desk:px-10 desk:pb-10 desk:pt-12">
        <Fill shape="egg" color="#FFE2A0" />
        <div className="relative">
          <div className="decor flex items-end justify-center">
            <Art name="house" className="w-24 desk:w-32" />
            <Art name="backpack" className="-ml-4 w-14 rotate-6 desk:w-18" />
          </div>
          <h3 className="mt-3 text-[1.4rem] desk:text-[1.55rem]">{t.title}</h3>
          <p className="mt-2 text-[0.99rem] leading-snug">{t.note}</p>
        </div>
      </div>
      <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 desk:grid-cols-2 desk:gap-y-7">
        {t.items.map((it, i) => (
          <li key={it.title} className={`flex items-center gap-4 ${i % 2 ? "desk:translate-y-4" : ""}`}>
            <span className="decor relative grid h-[4.6rem] w-[4.6rem] shrink-0 place-items-center desk:h-[5.6rem] desk:w-[5.6rem]">
              <Fill shape={homeShapes[i].shape} color={homeShapes[i].color} />
              <Art name={it.art} className="relative w-[58%]" />
            </span>
            <div>
              <h4 className="font-body text-[1.1rem] font-bold leading-tight desk:text-[1.16rem]">{it.title}</h4>
              <p className="mt-1 leading-snug">{it.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Rules({ t }: { t: ParentsCopy["rules"] }) {
  const rule = (i: number, right: boolean) => {
    const it = t.items[i];
    return (
      <li key={it.title} className={`relative flex items-center gap-4 ${right ? "" : "desk:flex-row-reverse desk:text-right"} ${i % 3 === 1 ? (right ? "desk:translate-x-6" : "desk:-translate-x-6") : ""}`}>
        <span className="relative grid h-[4.4rem] w-[4.4rem] shrink-0 place-items-center desk:h-[5.2rem] desk:w-[5.2rem]">
          <Fill shape={i % 2 ? "blobB" : "cookie"} color={["#FFD65C", "#FFD9A8", "#CFE0A4"][i % 3]} />
          <Art name={it.art} className="relative w-[56%]" />
          <span className="absolute -left-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-ink text-[0.9rem] font-bold text-white">{i + 1}</span>
        </span>
        <div>
          <h4 className="font-body text-[1.1rem] font-bold leading-tight desk:text-[1.16rem]">{it.title}</h4>
          <p className="mt-1 leading-snug">{it.text}</p>
        </div>
      </li>
    );
  };
  return (
    <div className="grid items-center gap-5 desk:grid-cols-[1fr_15rem_1fr] desk:gap-12">
      <ol className="grid gap-5 desk:gap-7">{[0, 1, 2].map((i) => rule(i, false))}</ol>
      <div className="decor relative hidden desk:block">
        <OrangeSlice withRays spin className="w-full" />
        <span className="blobby absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-6 whitespace-nowrap bg-white px-5 py-3 font-display text-[1.45rem] font-extrabold leading-none text-ink">{t.center}</span>
      </div>
      <ol start={4} className="grid gap-5 desk:gap-7">{[3, 4, 5].map((i) => rule(i, true))}</ol>
    </div>
  );
}

function ExtraBody({ id, t }: { id: Extra; t: ParentsCopy["extras"] }) {
  const lang = useLang();
  const list = (items: readonly L10n[]) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-[1.06rem]">
      {items.map((it) => (
        <li key={it.kk}>{it[lang]}</li>
      ))}
    </ol>
  );
  if (id === "faq")
    return (
      <div className="mt-4">
        {t.faq.items.map((f) => (
          <details key={f.q} className="group border-b-2 border-dotted border-apricot last:border-0">
            <summary className="flex min-h-12 list-none items-center justify-between gap-3 py-2 font-bold text-ink [&::-webkit-details-marker]:hidden">
              {f.q} <Icon name="down" className="h-5 w-5 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-3">{f.a}</p>
          </details>
        ))}
      </div>
    );
  if (id === "schedule") {
    if (k.schedule.length)
      return (
        <ul className="mt-4 space-y-2 text-[1.06rem]">
          {k.schedule.map((s) => (
            <li key={s.time} className="flex gap-4">
              <b className="w-28 shrink-0 text-ink">{s.time}</b> {s.title[lang]}
            </li>
          ))}
        </ul>
      );
    return (
      <>
        <ul className="mt-4 space-y-3 text-[1.08rem] font-semibold text-ink">
          {t.schedule.known.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <Art name={["sunface", "soup", "house"][i]} className="w-10" /> {s}
            </li>
          ))}
        </ul>
        <p className="mt-4">{t.schedule.empty}</p>
      </>
    );
  }
  const official = id === "admission" ? k.admissionSteps : k.admissionDocuments;
  return official.length ? list(official) : <p className="mt-3 text-[1.08rem]">{t[id].empty}</p>;
}

export default function ParentsSection() {
  const lang = useLang();
  const t = parentsCopy[lang];
  const [tab, setTab] = useState<Tab>("adaptation");
  const [open, setOpen] = useState(false);
  const [extra, setExtra] = useState<Extra>("admission");

  const panels: Record<Tab, ReactNode> = {
    adaptation: <Adaptation t={t.adaptation} />,
    home: <LeaveHome t={t.home} />,
    rules: <Rules t={t.rules} />,
  };

  return (
    <section id="parents" tabIndex={-1} aria-labelledby="parents-title" className="screen overflow-x-clip bg-cream">
      <Divider edge="dunes" color="#FFFBF4" />
      <div className="wrap">
        <Heading id="parents" title={ui[lang].nav.parents} lead={t.lead} className="desk:flex desk:items-end desk:gap-8 [&_p]:desk:max-w-none [&_p]:desk:pb-1">
          <Star className="-left-8 -top-2 hidden w-7 -rotate-12 desk:block" color="#FFB347" />
        </Heading>

        <div role="tablist" aria-label={t.tabsLabel} className="mt-5 flex flex-col gap-1 sm:flex-row sm:flex-wrap desk:mt-4 desk:gap-3">
          {TABS.map((id, i) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`parents-tab-${id}`}
              aria-selected={tab === id}
              aria-controls="parents-panel"
              tabIndex={tab === id ? 0 : -1}
              onClick={() => setTab(id)}
              onKeyDown={(e) => moveTab(e, i, TABS.length, (n) => setTab(TABS[n]))}
              className="relative flex min-h-[3.2rem] items-center gap-3 px-5 py-1.5 text-left text-[1.06rem] font-bold leading-tight text-ink desk:text-[1.12rem]"
            >
              {tab === id ? (
                <motion.span
                  layoutId="parents-tab"
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0 bg-orange"
                  style={{ borderRadius: "2.4rem 1.4rem 2.2rem 1.2rem / 1.6rem 2.2rem 1.3rem 2rem" }}
                />
              ) : (
                <span className="absolute inset-0 bg-butter/70 [border-radius:1.4rem_2.2rem_1.2rem_2.4rem/2rem_1.4rem_2.2rem_1.5rem]" />
              )}
              <Art name={tabArt[id]} className="relative w-9" />
              <span className="relative">{t.tabs[id]}</span>
            </button>
          ))}
        </div>

        <div id="parents-panel" role="tabpanel" aria-labelledby={`parents-tab-${tab}`} className="mt-6 desk:mt-5 desk:grid desk:min-h-[26.5rem] desk:items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={tab} {...swap}>
              {panels[tab]}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 desk:mt-4 desk:flex desk:items-center desk:gap-5">
          <h3 className="text-[1.3rem] desk:max-w-[9rem] desk:text-[1.2rem]">{t.extras.label}</h3>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 desk:mt-0 desk:flex desk:flex-1 desk:gap-3">
            {EXTRAS.map((id) => (
              <button
                key={id}
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setExtra(id);
                  setOpen(true);
                }}
                className={`flex min-h-[3.2rem] items-center gap-2.5 px-4 py-1.5 text-left font-bold leading-tight text-ink transition-transform hover:-translate-y-0.5 desk:flex-1 ${extraLook[id].cls}`}
              >
                <Art name={extraLook[id].art} className="w-8" />
                {t.extras[id].title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label={t.extras[extra].title}>
        <div className="relative">
          <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[2rem_3.2rem_1.8rem_3rem] bg-cream p-6 sm:p-9">
            <div className="flex items-center gap-4 pr-12">
              <Art name={extraLook[extra].art} className="w-14" />
              <h3 className="text-[1.75rem]">{t.extras[extra].title}</h3>
            </div>
            <ExtraBody id={extra} t={t.extras} />
            <a href={waLink(ui[lang].wa.ask)} target="_blank" rel="noopener noreferrer" className="btn btn-leaf mt-6">
              <Icon name="whatsapp" /> {ui[lang].common.write}
            </a>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label={ui[lang].common.close} className="blobby absolute right-3 top-3 grid h-12 w-12 place-items-center bg-orange text-ink">
            <Icon name="close" className="h-6 w-6" />
          </button>
        </div>
      </Modal>
    </section>
  );
}
