"use client";

import { useRef, useState } from "react";
import { ui } from "@/i18n/ui";
import { asset, media } from "@/lib/media";
import { useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";
import { Blossom, Cloud, Divider, Leaf, Peel } from "../decor/Decor";
import Art from "../ui/Art";
import Heading from "../ui/Heading";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import { Fill, ShapedPhoto } from "../ui/Shape";

/** Плоды на ветке: у каждого направления своя форма, цвет и длина черенка. */
const fruit: { shape: ShapeName; color: string; art: string; stem: string }[] = [
  { shape: "blobC", color: "#FF9A3D", art: "hug", stem: "desk:h-5" },
  { shape: "leaf", color: "#CFE0A4", art: "puzzle", stem: "desk:h-11" },
  { shape: "blossom", color: "#FFD65C", art: "book", stem: "desk:h-6" },
  { shape: "drop", color: "#FFC27A", art: "palette", stem: "desk:h-12" },
  { shape: "sun", color: "#FFE08A", art: "star", stem: "desk:h-5" },
];

function AboutVideo({ src, label }: { src: string; label: { on: string; off: string } }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  return (
    <>
      <video ref={ref} src={asset(src)} autoPlay loop muted={muted} playsInline preload="metadata" className="h-full w-full object-cover" />
      <button
        type="button"
        onClick={() => {
          setMuted(!muted);
          if (muted) ref.current?.play();
        }}
        className="btn btn-milk absolute bottom-[14%] left-1/2 -translate-x-1/2"
      >
        <Icon name={muted ? "soundOff" : "soundOn"} /> {muted ? label.on : label.off}
      </button>
    </>
  );
}

export default function About() {
  const lang = useLang();
  const t = ui[lang].about;
  const title = ui[lang].nav.about;
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="screen bg-cream">
      <Divider edge="hills" color="#FFFBF4" />
      <div className="wrap">
        <div className="grid items-center gap-x-12 gap-y-6 desk:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="relative mx-auto h-[15rem] w-full max-w-[25rem] desk:h-[19.5rem] desk:max-w-none">
            <Peel className="left-0 top-0 w-20 desk:w-24" />
            <ShapedPhoto
              shape="cloud"
              photo={media.aboutMain}
              alt={t.altMain}
              position="50% 62%"
              back="#FFD65C"
              backClass="-translate-x-2 translate-y-3"
              className="absolute left-[2%] top-[4%] h-[84%] w-[86%]"
            >
              {media.aboutVideo ? <AboutVideo src={media.aboutVideo} label={{ on: t.soundOn, off: t.soundOff }} /> : undefined}
            </ShapedPhoto>
            {/* Временная маленькая картинка не ставится рядом с настоящим фото */}
            {(!media.aboutSmall.placeholder || media.aboutMain.placeholder) && (
            <ShapedPhoto
              thumb
              shape="drop"
              photo={media.aboutSmall}
              alt={t.altSmall}
              position="75% 80%"
              back="#FF861F"
              backClass="translate-x-1 translate-y-1.5"
              className="absolute bottom-0 right-[1%] h-[40%] w-[27%]"
            />
            )}
            <Blossom className="right-[3%] top-[12%] w-10 desk:w-14" />
          </Reveal>

          <div className="relative">
            <Heading id="about" title={title}>
              <Leaf className="-right-14 -top-2 w-12 -rotate-12" />
            </Heading>
            <p className="mt-4 text-[1.1rem] font-semibold text-ink desk:text-[1.3rem]">{t.lead}</p>
            <p className="mt-3 max-w-[38rem] text-[1.05rem] desk:text-[1.15rem]">{t.text}</p>
            <Cloud className="drift -bottom-16 right-0 hidden h-12 w-28 desk:block" color="#FFEFD6" />
          </div>
        </div>

        {/* Апельсиновая ветка с пятью направлениями */}
        <div className="relative mt-8 desk:mt-7">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" className="decor absolute inset-x-0 top-0 hidden h-10 w-full desk:block">
            <path d="M0 34C160 6 320 52 520 30s380-26 680 6" fill="none" stroke="#A9683C" strokeWidth="8" strokeLinecap="round" />
          </svg>
          <Leaf className="left-[19%] top-0 hidden w-14 -rotate-[30deg] desk:block" />
          <Leaf className="left-[41%] top-6 hidden w-12 rotate-[28deg] desk:block" color="#93B862" />
          <Leaf className="left-[61%] -top-3 hidden w-14 -rotate-[20deg] desk:block" />
          <Leaf className="left-[81%] top-4 hidden w-12 rotate-[24deg] desk:block" color="#93B862" />
          <span aria-hidden="true" className="decor absolute bottom-10 left-[2.4rem] top-4 w-1.5 rounded-full bg-[#A9683C] desk:hidden" />

          <ul className="relative grid gap-4 desk:grid-cols-5 desk:gap-5 desk:pt-6">
            {t.points.map((p, i) => (
              <li key={p.title} className="flex items-center gap-4 desk:flex-col desk:gap-0 desk:text-center">
                <span aria-hidden="true" className={`decor hidden w-1 rounded-full bg-[#A9683C] desk:block ${fruit[i].stem}`} />
                <span className="decor relative grid h-[4.8rem] w-[4.8rem] shrink-0 place-items-center desk:h-[5.6rem] desk:w-[5.6rem]">
                  <Fill shape={fruit[i].shape} color={fruit[i].color} />
                  <Art name={fruit[i].art} className="relative w-[56%]" />
                </span>
                <span className="block">
                  <h3 className="text-[1.12rem] desk:mt-2 desk:text-[1.15rem]">{p.title}</h3>
                  <span className="mt-1 block text-[0.98rem] leading-snug">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
