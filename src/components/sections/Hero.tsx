"use client";

import { kindergarten as k, waLink } from "@/config/kindergarten";
import { ui } from "@/i18n/ui";
import { media } from "@/lib/media";
import { useLang } from "@/lib/prefs";
import { goTo } from "@/lib/scroll";
import type { ShapeName } from "@/lib/shapes";
import { Blossom, Cloud, Leaf, OrangeSlice, RainbowArc, Star } from "../decor/Decor";
import Art from "../ui/Art";
import Icon from "../ui/Icon";
import { Fill, ShapedPhoto } from "../ui/Shape";

const factLook: { shape: ShapeName; color: string; tilt: string }[] = [
  { shape: "flower", color: "#FF9A3D", tilt: "-rotate-3" },
  { shape: "cloud", color: "#FFFFFF", tilt: "translate-y-1" },
  { shape: "blobB", color: "#FFD65C", tilt: "rotate-2" },
  { shape: "leaf", color: "#CFE0A4", tilt: "-translate-y-1" },
];

export default function Hero() {
  const lang = useLang();
  const t = ui[lang].hero;
  return (
    <section id="home" tabIndex={-1} aria-labelledby="home-title" className="screen overflow-x-clip bg-[linear-gradient(#FFF5E6,#FFE7C2)] !pt-5 desk:!pt-2">
      <Cloud className="drift-slow left-[3%] top-[6%] hidden h-12 w-28 opacity-90 desk:block" />
      <Cloud className="drift right-[2%] top-[42%] hidden h-14 w-32 opacity-90 desk:block" />

      {/* Холмы на горизонте */}
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true" className="decor pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full desk:h-[15rem]">
        <path d="M0 220V96c190-70 420-64 640 6s470 64 800-62v180z" fill="#FFD9A8" />
        <path d="M0 220v-62c240-50 470-10 700 18s500 8 740-64v108z" fill="#FFC873" />
      </svg>

      <div className="wrap flex flex-col items-center text-center desk:grid desk:grid-cols-[1.1fr_0.9fr] desk:items-center desk:gap-x-8 desk:text-left">
        <div className="contents desk:block">
          <h1 id="home-title" className="order-1">
            <span className="block text-[clamp(2rem,12.2vw,4.6rem)] leading-[0.98] text-rust desk:text-[6.2rem]">«{k.brand}»</span>
            <span className="block text-[clamp(1.5rem,7.8vw,2.8rem)] desk:text-[3.3rem]">{k.kind[lang]}</span>
          </h1>
          <p className="order-2 mt-2 font-display text-[1.2rem] font-semibold leading-snug text-ink desk:mt-4 desk:text-[1.75rem]">{t.tagline}</p>
          <p className="order-5 mt-5 max-w-[35rem] text-[1.05rem] desk:mt-3 desk:text-[1.15rem]">{t.text}</p>
          <div className="order-4 mt-5 flex w-full flex-wrap justify-center gap-3 desk:mt-6 desk:justify-start">
            <a href={waLink(ui[lang].wa.enroll)} target="_blank" rel="noopener noreferrer" className="btn btn-orange desk:min-h-[3.3rem] desk:px-7 desk:text-[1.1rem]">
              <Icon name="whatsapp" /> {t.enroll}
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                goTo("about");
              }}
              className="btn btn-milk desk:min-h-[3.3rem] desk:px-7 desk:text-[1.1rem]"
            >
              {t.more} <Icon name="down" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative order-3 mt-4 aspect-square w-[min(66vw,20rem)] desk:order-none desk:row-span-2 desk:mt-0 desk:w-[31rem] desk:justify-self-center">
          <OrangeSlice withRays spin className="absolute -right-[11%] -top-[7%] w-[50%]" />
          <RainbowArc className="-bottom-[3%] -left-[6%] w-[38%] -rotate-[10deg]" />
          <ShapedPhoto
            eager
            shape="blobA"
            photo={media.hero}
            alt={t.alt}
            position="45% 50%"
            back="#FF861F"
            backClass="translate-x-[2.5%] translate-y-[3.5%] rotate-3"
            className="absolute inset-[4%]"
          />
          <Leaf className="-bottom-[1%] right-[12%] w-[22%] rotate-[18deg]" />
          <Blossom className="bottom-[4%] right-[2%] w-[15%]" />
          <Art name="butterfly" eager className="drift absolute -left-[3%] top-[24%] w-[14%] -rotate-12" />
          <Star className="drift-slow left-[14%] -top-[1%] w-[7%]" color="#FFB347" />
        </div>

        <ul className="order-6 mt-6 grid w-full max-w-[25rem] grid-cols-2 gap-x-3 gap-y-3 desk:mt-5 desk:flex desk:max-w-none desk:gap-2.5">
          {t.facts.map((f, i) => (
            <li key={f.small} className={`plain relative grid h-[6.2rem] place-content-center px-3 text-center text-ink desk:w-[10.2rem] ${factLook[i].tilt}`}>
              <Fill shape={factLook[i].shape} color={factLook[i].color} />
              <span className={`relative font-display font-extrabold leading-none ${f.big.length > 6 ? "text-[1.3rem]" : "text-[1.75rem]"}`}>{f.big}</span>
              <span className="relative mt-1 text-[0.95rem] font-semibold leading-tight">{f.small}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
