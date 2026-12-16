"use client";

import { useState } from "react";
import { waLink } from "@/config/kindergarten";
import { ui } from "@/i18n/ui";
import { media } from "@/lib/media";
import { useLang } from "@/lib/prefs";
import { Divider, Peel, Star } from "../decor/Decor";
import Art from "../ui/Art";
import Heading from "../ui/Heading";
import Icon from "../ui/Icon";
import Modal from "../ui/Modal";
import Reveal from "../ui/Reveal";
import { Fill, ShapedPhoto } from "../ui/Shape";

type Club = "speech" | "dance";

export default function Clubs() {
  const lang = useLang();
  const t = ui[lang].clubs;
  const [open, setOpen] = useState(false);
  const [club, setClub] = useState<Club>("speech");
  const show = (c: Club) => {
    setClub(c);
    setOpen(true);
  };
  const c = t[club];

  const text = (id: Club) => (
    <div>
      <h3 className="text-[1.9rem] desk:text-[2.4rem]">{t[id].name}</h3>
      <ul className="mt-2.5 space-y-1.5 text-[1.05rem] font-medium leading-snug text-ink desk:text-[1.15rem]">
        {t[id].points.map((p) => (
          <li key={p} className="flex items-start gap-2.5">
            <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-[0.2em] h-4 w-4 shrink-0">
              {id === "speech" ? <circle cx="10" cy="10" r="7" fill="none" stroke="#C9540A" strokeWidth="5" /> : <path d="M3 13c4-12 10 8 14-6" fill="none" stroke="#C9540A" strokeWidth="5" strokeLinecap="round" />}
            </svg>
            {p}
          </li>
        ))}
      </ul>
      {/* ::after растягивает кнопку на всю карточку */}
      <button type="button" onClick={() => show(id)} aria-label={`${t[id].name}: ${ui[lang].common.more}`} className="btn btn-orange mt-4 !transform-none after:absolute after:inset-0 after:z-[2] after:content-['']">
        {ui[lang].common.more} <Icon name="right" className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <section id="clubs" tabIndex={-1} aria-labelledby="clubs-title" className="screen overflow-x-clip bg-milk">
      <Divider edge="wave" color="#FFF5E6" />
      <div className="wrap">
        <Heading id="clubs" title={ui[lang].nav.clubs} lead={t.lead} className="desk:text-center [&_p]:desk:mx-auto [&_p]:desk:max-w-none">
          <Art name="notes" className="absolute -right-12 -top-3 w-10 rotate-12 desk:-right-16 desk:w-14" />
        </Heading>

        <div className="mt-8 grid gap-12 desk:mt-6 desk:grid-cols-2 desk:gap-14">
          {/* Логопед: речевое облачко */}
          <Reveal className="group relative">
            <div className="plain relative isolate px-[9%] pb-[19%] pt-[8%] desk:h-[32.5rem] desk:px-[3.6rem] desk:pb-[6.8rem] desk:pt-[2.4rem]">
              <Fill shape="bubble" color="#FFE08A" className="-z-10" />
              <ShapedPhoto
                shape="puddle"
                photo={media.speech}
                alt={t.speech.alt}
                position="30% 80%"
                back="#FF861F"
                backClass="-rotate-3 translate-x-1 translate-y-1.5"
                className="mb-4 h-[11.5rem] w-full transition-transform duration-300 group-hover:-rotate-1 desk:h-[11.8rem]"
              />
              {text("speech")}
              <Art name="speech" className="drift absolute -right-1 -top-5 w-16 desk:-right-6 desk:-top-4 desk:w-24" />
              <Art name="letters" className="absolute bottom-[25%] right-[8%] hidden w-16 rotate-6 desk:block" />
            </div>
          </Reveal>

          {/* Би өнері: сцена с лентой, фото внизу */}
          <Reveal delay={0.06} className="group relative">
            <div className="plain relative isolate flex flex-col-reverse px-[9%] py-[9%] desk:h-[32.5rem] desk:flex-col desk:justify-between desk:px-[4.4rem] desk:pb-[2.6rem] desk:pt-[2.8rem]">
              <Fill shape="stage" color="#FFC98A" className="-z-10" />
              <svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true" className="decor absolute inset-0 -z-10 h-full w-full" fill="none">
                <path d="M338 56c40 10 34 62 4 56s-6-52 28-26 8 92-22 98" stroke="#FFF3DC" strokeWidth="9" strokeLinecap="round" />
              </svg>
              {text("dance")}
              <ShapedPhoto
                shape="puff"
                photo={media.dance}
                alt={t.dance.alt}
                position="70% 22%"
                back="#FFF3DC"
                backClass="rotate-2 scale-[1.04]"
                className="mb-5 h-[12.5rem] w-full transition-transform duration-300 group-hover:rotate-1 desk:mb-0 desk:h-[13.2rem]"
              />
              <Art name="ballet" className="drift-slow absolute right-[4%] top-[2%] w-16 desk:right-[7%] desk:top-[6%] desk:w-24" />
            </div>
          </Reveal>
        </div>
        <Star className="-left-1 bottom-10 hidden w-8 desk:block" />
        <Peel className="right-[46%] top-[46%] hidden w-20 rotate-12 desk:block" color="#FFB347" />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label={c.name}>
        <div className="relative">
          <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[3rem_2rem_3.4rem_1.8rem] bg-cream p-6 sm:p-9">
            <ShapedPhoto shape={club === "speech" ? "puddle" : "puff"} photo={media[club]} alt={c.alt} position={club === "speech" ? "30% 80%" : "70% 22%"} back={club === "speech" ? "#FFD65C" : "#FFB347"} backClass="translate-y-2" className="mx-auto h-[10rem] w-full max-w-[26rem] sm:h-[14rem]" />
            <h3 className="mt-6 text-[2rem]">{c.name}</h3>
            <p className="mt-2 text-[1.08rem]">{c.text}</p>
            <h4 className="mt-4 text-[1.2rem] font-semibold">{t.details}</h4>
            <ul className="mt-2 space-y-2">
              {c.items.map((it, i) => (
                <li key={it} className="flex items-start gap-3">
                  <span className="blobby grid h-7 w-7 shrink-0 place-items-center bg-sun text-[0.9rem] font-bold text-ink">{i + 1}</span>
                  {it}
                </li>
              ))}
            </ul>
            <a href={waLink(`${ui[lang].wa.ask} (${c.name})`)} target="_blank" rel="noopener noreferrer" className="btn btn-leaf mt-6">
              <Icon name="whatsapp" /> {t.ask}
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
