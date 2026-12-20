"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useMemo, useState } from "react";
import { kindergarten as k } from "@/config/kindergarten";
import { ui } from "@/i18n/ui";
import { asset, media } from "@/lib/media";
import { useA11y, useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";
import { Drips } from "../decor/Decor";
import Art from "../ui/Art";
import Heading from "../ui/Heading";
import Icon from "../ui/Icon";
import Lightbox, { type GalleryItem } from "../ui/Lightbox";
import { Fill } from "../ui/Shape";

const CATS = ["rooms", "lessons", "events"] as const;
const FILTERS = ["all", ...CATS, "videos"] as const;
type Filter = (typeof FILTERS)[number];

/** Рамки чередуются так, чтобы одинаковые не стояли рядом; basis — доля ширины в ряду. */
const frames: { shape: ShapeName; back: string; tilt: string; basis: string }[] = [
  { shape: "blobA", back: "#FF861F", tilt: "rotate-2 translate-y-1.5", basis: "desk:w-[19rem]" },
  { shape: "cookie", back: "#FFF5E6", tilt: "scale-[1.045]", basis: "desk:w-[15.5rem]" },
  { shape: "cloud", back: "#FFD65C", tilt: "translate-y-2", basis: "desk:w-[20rem]" },
  { shape: "egg", back: "#CFE0A4", tilt: "-rotate-3 translate-x-1", basis: "desk:w-[14rem]" },
  { shape: "leaf", back: "#A9C978", tilt: "translate-x-1 translate-y-1.5", basis: "desk:w-[17rem]" },
  { shape: "puff", back: "#FFF5E6", tilt: "-rotate-2 scale-[1.04]", basis: "desk:w-[19.5rem]" },
  { shape: "flower", back: "#FF861F", tilt: "rotate-6", basis: "desk:w-[15.5rem]" },
  { shape: "blobC", back: "#FFD65C", tilt: "-translate-x-1.5 translate-y-1.5", basis: "desk:w-[18rem]" },
];

export default function Gallery() {
  const lang = useLang();
  const a11y = useA11y();
  const t = ui[lang].gallery;
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState<number | null>(null);
  const [last, setLast] = useState(0);

  const items = useMemo<GalleryItem[]>(() => {
    const photos = (cat: (typeof CATS)[number] | "photos") =>
      media.gallery[cat].map((p, i): GalleryItem => ({ key: `${cat}-${i}`, type: "photo", src: p.src, thumb: p.thumb, w: p.w, h: p.h, alt: `${t.alts[cat]} ${i + 1}` }));
    const videos = media.videos.map((src, i): GalleryItem => ({ key: `video-${i}`, type: "video", src, thumb: src, w: 16, h: 9, alt: `${t.video} ${i + 1}` }));
    if (filter === "videos") return videos;
    if (filter !== "all") return photos(filter);
    // «Барлығы»: свои фото по порядку, затем категории вперемешку, чтобы на первом экране были все
    const lists = [...CATS.map(photos), videos];
    const mixed: GalleryItem[] = photos("photos");
    for (let i = 0; i < Math.max(...lists.map((l) => l.length)); i++) for (const l of lists) if (l[i]) mixed.push(l[i]);
    return mixed;
  }, [filter, t]);

  const onIndex = useCallback((i: number | null) => {
    if (i !== null) setLast(i);
    setIndex(i);
  }, []);

  // Кнопки пустых альбомов не показываем, когда фото лежат общим списком
  const filters = FILTERS.filter((f) => f === "all" || f === "videos" || media.gallery[f].length || !media.gallery.photos.length);
  const temporary = CATS.some((c) => media.gallery[c].some((p) => p.placeholder));
  const shown = items.slice(0, 8);
  const oneRow = shown.length <= 4;

  return (
    <section id="gallery" tabIndex={-1} aria-labelledby="gallery-title" className="screen overflow-x-clip bg-[#FFD08C] desk:!pt-8">
      <Drips color="#FFF5E6" />
      <div className="wrap">
        <div className="desk:flex desk:items-end desk:justify-between desk:gap-8">
          <Heading id="gallery" title={ui[lang].nav.gallery} lead={t.lead}>
            <Art name="palette" className="absolute -right-14 -top-1 w-11 rotate-12 desk:-right-18 desk:w-14" />
          </Heading>
          <div role="group" aria-label={ui[lang].nav.gallery} className="mt-4 flex flex-wrap gap-2 desk:mt-0">
            {filters.map((f, i) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`min-h-11 px-4 font-bold text-ink transition-colors ${i % 2 ? "rounded-[1.6rem_1rem_1.5rem_1.1rem]" : "rounded-[1rem_1.6rem_1.1rem_1.5rem]"} ${
                  filter === f ? "bg-ink !text-white" : "bg-white/70 hover:bg-white"
                }`}
              >
                {t.filters[f]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 desk:mt-5 desk:grid desk:h-[30.5rem] desk:place-items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="w-full">
              {shown.length ? (
                <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 desk:flex desk:flex-wrap desk:justify-center desk:gap-x-7 desk:gap-y-6">
                  {shown.map((it, i) => {
                    const f = frames[i % frames.length];
                    const more = i === shown.length - 1 ? items.length - shown.length : 0;
                    return (
                      <li
                        key={it.key}
                        className={`relative h-[9.5rem] sm:h-[12rem] ${i % 2 ? "max-sm:translate-y-3" : ""} ${f.basis} ${
                          oneRow ? "desk:h-[17rem]" : `desk:h-[14rem] ${i % 2 ? "desk:translate-y-2" : "desk:-translate-y-1"}`
                        }`}
                      >
                        <button type="button" onClick={() => onIndex(i)} aria-label={`${t.open}: ${it.alt}${more ? ` (+${more})` : ""}`} className="group relative block h-full w-full transition-transform duration-200 hover:-translate-y-1">
                          <Fill shape={f.shape} color={f.back} className={f.tilt} />
                          <span className="absolute inset-0 block overflow-hidden" style={a11y ? undefined : { clipPath: `url(#clip-${f.shape})` }}>
                            {it.type === "photo" ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={asset(it.thumb)} alt="" width={it.w} height={it.h} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                            ) : (
                              <>
                                <video src={`${asset(it.src)}#t=0.5`} muted playsInline preload="metadata" tabIndex={-1} className="h-full w-full object-cover" />
                                <span className="blobby absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center bg-orange text-ink">
                                  <Icon name="play" className="h-6 w-6" />
                                </span>
                              </>
                            )}
                            {more > 0 && (
                              <span className="absolute inset-0 grid place-content-center bg-[#552A13]/65 text-center text-white">
                                <span className="font-display text-[2.2rem] font-extrabold leading-none">+{more}</span>
                                <span className="mt-1 font-semibold">{t.showAll}</span>
                              </span>
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="plain relative mx-auto max-w-[34rem] px-10 py-16 text-center desk:py-20">
                  <Fill shape="cloud" color="#FFF5E6" />
                  <div className="relative">
                    <Art name="balloon" className="mx-auto w-16" />
                    <p className="mx-auto mt-3 max-w-[22rem] text-[1.08rem]">{t.emptyVideo}</p>
                    <a href={k.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-orange mt-4">
                      <Icon name="instagram" /> {k.instagramHandle}
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        {temporary && filter !== "videos" && <p className="mt-7 text-center text-[0.98rem] text-ink desk:mt-4">{t.temp}</p>}
      </div>
      <Lightbox items={items} index={index} last={last} onIndex={onIndex} t={t} close={ui[lang].common.close} />
    </section>
  );
}
