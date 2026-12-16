"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { asset } from "@/lib/media";
import type { Ui } from "@/i18n/ui";
import Icon from "./Icon";
import Modal from "./Modal";

export type GalleryItem = { key: string; type: "photo" | "video"; src: string; thumb: string; w: number; h: number; alt: string };

type Props = { items: GalleryItem[]; index: number | null; last: number; onIndex: (i: number | null) => void; t: Ui["gallery"]; close: string };

/** Просмотр на весь экран: стрелки, клавиатура, свайпы, Escape. last — кадр на время анимации закрытия. */
export default function Lightbox({ items, index, last, onIndex, t, close }: Props) {
  const current = Math.min(index ?? last, items.length - 1);
  const item = items[current];
  const many = items.length > 1;
  const step = (d: number) => onIndex((current + d + items.length) % items.length);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
      if (e.key === "ArrowRight") onIndex((index + 1) % items.length);
    };
    document.addEventListener("keydown", onKey);
    // Соседние кадры загружаем заранее
    for (const d of [-1, 1]) {
      const near = items[(index + d + items.length) % items.length];
      if (near?.type === "photo") new Image().src = asset(near.src);
    }
    return () => document.removeEventListener("keydown", onKey);
  }, [index, items, onIndex]);

  if (!item) return null;
  const arrow = "blobby absolute top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 place-items-center bg-orange text-ink transition-transform hover:scale-105 sm:grid";

  return (
    <Modal full open={index !== null} onClose={() => onIndex(null)} label={item.alt}>
      <div className="relative flex h-full flex-col overflow-hidden bg-[#3A1C0C]/95 text-white" onClick={(e) => e.target === e.currentTarget && onIndex(null)}>
        <div className="flex items-center justify-between gap-4 p-3 sm:p-5">
          <p aria-live="polite" className="font-semibold">
            {current + 1} / {items.length}
            <span className="ml-3 font-normal opacity-90">{item.alt}</span>
          </p>
          <button type="button" onClick={() => onIndex(null)} aria-label={close} className="blobby grid h-12 w-12 shrink-0 place-items-center bg-sun text-[#552A13]">
            <Icon name="close" className="h-6 w-6" />
          </button>
        </div>

        <div className="relative min-h-0 flex-1 px-3 sm:px-24" onClick={(e) => e.target === e.currentTarget && onIndex(null)}>
          <motion.div
            key={item.key}
            className="flex h-full w-full touch-pan-y items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            drag={many && item.type === "photo" ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60 || info.velocity.x < -500) step(1);
              else if (info.offset.x > 60 || info.velocity.x > 500) step(-1);
            }}
            onClick={(e) => e.target === e.currentTarget && onIndex(null)}
          >
            {item.type === "photo" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(item.src)} alt={item.alt} width={item.w} height={item.h} draggable={false} className="h-auto max-h-full w-auto max-w-full select-none rounded-[1.6rem_1rem_1.8rem_0.9rem] object-contain" />
            ) : (
              <video src={asset(item.src)} controls autoPlay playsInline className="max-h-full max-w-full rounded-2xl" />
            )}
          </motion.div>
          {many && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label={t.prev} className={`${arrow} left-5`}>
                <Icon name="left" className="h-7 w-7" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t.next} className={`${arrow} right-5`}>
                <Icon name="right" className="h-7 w-7" />
              </button>
            </>
          )}
        </div>

        {/* На телефоне стрелки внизу, под большим пальцем */}
        <div className="flex min-h-6 justify-center gap-6 p-4">
          {many && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label={t.prev} className="blobby grid h-13 w-16 place-items-center bg-orange text-ink sm:hidden">
                <Icon name="left" className="h-6 w-6" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t.next} className="blobby grid h-13 w-16 place-items-center bg-orange text-ink sm:hidden">
                <Icon name="right" className="h-6 w-6" />
              </button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
