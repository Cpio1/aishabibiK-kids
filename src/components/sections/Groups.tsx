"use client";

import { kindergarten as k } from "@/config/kindergarten";
import { ui } from "@/i18n/ui";
import { useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";
import { Divider, Star } from "../decor/Decor";
import Art from "../ui/Art";
import Heading from "../ui/Heading";
import Reveal from "../ui/Reveal";
import { Fill } from "../ui/Shape";

/** Бөбек сидит на облаке, Балдырған растёт из цветка, Балапан вылупляется из яйца. */
const look: Record<string, { shape: ShapeName; color: string; box: string; art: string; age: string }> = {
  bobek: { shape: "cloud", color: "#FFFFFF", box: "px-[12%] sm:px-[15%] pt-[4.6rem] pb-10 desk:pt-[4.4rem]", art: "w-24 desk:w-[7.4rem] -rotate-6", age: "bg-peach" },
  baldyrgan: { shape: "flower", color: "#DCEAB6", box: "px-[12%] sm:px-[15%] pt-[4.6rem] pb-10 desk:pt-[4.4rem]", art: "w-24 desk:w-[7.2rem]", age: "bg-white" },
  balapan: { shape: "egg", color: "#FFC27A", box: "px-[12%] sm:px-[15%] pt-[4.6rem] pb-10 desk:pt-[4.4rem]", art: "w-24 desk:w-[7.4rem] rotate-3", age: "bg-butter" },
};

const years = (age: number, lang: "kk" | "ru") => (lang === "kk" ? `${age} жас` : `${age} ${age < 5 ? "года" : "лет"}`);

const plate = [
  { rim: "#FF9A3D", shift: "desk:translate-y-3" },
  { rim: "#A9C978", shift: "desk:translate-y-1" },
  { rim: "#FFB347", shift: "desk:translate-y-2" },
  { rim: "#FFD65C", shift: "desk:translate-y-0" },
  { rim: "#E9803A", shift: "desk:translate-y-2" },
];

export default function Groups() {
  const lang = useLang();
  const t = ui[lang].groups;
  return (
    <section id="groups" tabIndex={-1} aria-labelledby="groups-title" className="screen bg-butter !pb-0 desk:justify-between">
      <Divider edge="puffs" color="#FFEAB0" />
      <div className="wrap desk:flex desk:flex-1 desk:flex-col desk:justify-center">
        <Heading id="groups" title={ui[lang].nav.groups} lead={t.lead} className="desk:flex desk:items-end desk:gap-8">
          <Star className="-left-7 -top-3 hidden w-7 -rotate-12 desk:block" color="#FF861F" />
        </Heading>
        <Art name="kite" className="sway absolute right-4 -top-3 w-14 desk:right-10 desk:top-0 desk:w-20" />

        <ul className="mt-14 grid grid-cols-1 gap-14 desk:mt-[4.4rem] desk:grid-cols-3 desk:gap-9">
          {k.groups.map((g, i) => {
            const s = look[g.id];
            return (
              <li key={g.id} className={i === 1 ? "desk:translate-y-3" : ""}>
                <Reveal delay={i * 0.06} className={`plain relative mx-auto max-w-[25rem] text-center desk:max-w-none ${s.box}`}>
                  <Fill shape={s.shape} color={s.color} className="drop-shadow-[0_0.5rem_0.6rem_rgb(117_62_32/0.14)]" />
                  <Art name={g.art} className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[38%] ${s.art}`} />
                  <h3 className="relative text-[clamp(1.5rem,8.2vw,1.9rem)] desk:text-[2.15rem]">«{g.name}»</h3>
                  <p className="relative mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-bold text-ink">
                    <span className={`blobby px-3 py-0.5 ${s.age}`}>{years(g.age, lang)}</span>
                    {g.level[lang]}
                  </p>
                  <p className="relative mt-2 text-[1.02rem] leading-snug desk:text-[1.08rem]">{g.text[lang]}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Скатерть с пятью тарелками */}
      <div className="relative mt-12 bg-cream pb-16 pt-8 desk:mt-10 desk:pb-[3.2rem] desk:pt-6">
        <Divider edge="scallop" color="#FFFBF4" className="h-5 desk:h-7" />
        <svg aria-hidden="true" className="decor absolute inset-0 h-full w-full opacity-60">
          <defs>
            <pattern id="gingham" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M0 0h22v44H0zM0 0h44v22H0z" fill="#FFB347" fillOpacity=".16" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gingham)" />
        </svg>
        <div className="wrap grid items-center gap-6 desk:grid-cols-[15rem_1fr] desk:gap-8">
          <div className="text-center desk:text-left">
            <h3 className="text-[1.75rem] desk:text-[2rem]">{t.mealsTitle}</h3>
            <p className="mt-1.5">{t.mealsText}</p>
          </div>
          <ol className="flex flex-wrap justify-center gap-x-5 gap-y-5 desk:flex-nowrap desk:justify-between desk:gap-4">
            {k.meals.map((m, i) => (
              <li key={m.id} className={`w-[7.4rem] text-center desk:w-auto desk:flex-1 ${plate[i].shift}`}>
                <span
                  className="decor mx-auto grid h-[5.4rem] w-[5.4rem] place-items-center rounded-full bg-white desk:h-[6rem] desk:w-[6rem]"
                  style={{ boxShadow: `0 0 0 0.3rem #fff, 0 0 0 0.62rem ${plate[i].rim}, 0 0.9rem 1rem rgb(117 62 32 / 0.2)` }}
                >
                  <Art name={m.art} className="w-[66%]" />
                </span>
                <h4 className="mt-4 text-[1.02rem] font-semibold leading-tight">{m.name[lang]}</h4>
                {m.time && <p className="font-bold">{m.time}</p>}
                {m.menu[lang] && <p className="text-[0.95rem] leading-snug">{m.menu[lang]}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
