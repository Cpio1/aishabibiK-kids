"use client";

import { isUrl, kindergarten as k, waLink } from "@/config/kindergarten";
import { ui } from "@/i18n/ui";
import { asset, media, SITE_URL } from "@/lib/media";
import { useLang } from "@/lib/prefs";
import { Divider, Leaf, PaperPlane } from "../decor/Decor";
import Art from "../ui/Art";
import Heading from "../ui/Heading";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import { Fill } from "../ui/Shape";

const Peg = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 16 40" aria-hidden="true" className={`decor absolute -top-5 z-10 h-9 w-4 ${className}`}>
    <path d="M3 2h4v36H2zM9 2h4l1 36H9z" fill="#D98A4B" />
    <path d="M2 14h12" stroke="#753E20" strokeWidth="2.5" />
  </svg>
);

/** Лист бумаги с волнистым оторванным краем. */
const Paper = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true" className="decor absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_0.6rem_0.8rem_rgb(117_62_32/0.18)]">
    <path d="M4 6C130 0 270 8 397 2c-4 90 5 190-1 284-18 14-32-8-50 2s-34 12-52 1-36-6-54 4-36 4-52-6-36-4-54 5-34 4-50-5-38 8-76 4C-2 194 8 96 4 6z" fill="#fff" />
    <path d="M30 40h340M30 72h340M30 104h340M30 136h340M30 168h340M30 200h340M30 232h340M30 264h340" stroke="#FFE2B8" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity=".55" />
  </svg>
);

export default function Documents() {
  const lang = useLang();
  const t = ui[lang].documents;
  const links = k.documents.filter((d) => isUrl(d.url));
  const count = links.length + media.documents.length;

  return (
    <section id="documents" tabIndex={-1} aria-labelledby="documents-title" className="screen overflow-x-clip bg-butter">
      <Divider edge="paper" color="#FFEAB0" />
      <div className="wrap">
        <div className="relative">
          <Heading id="documents" title={ui[lang].nav.documents} lead={t.lead}>
            <Leaf className="-right-14 top-1 w-11 -rotate-[24deg]" />
          </Heading>
          <PaperPlane className="right-0 top-0 hidden w-60 sm:block desk:w-72" />
        </div>

        {/* Бельевая верёвка, на которой сушатся рисунки и висят документы */}
        <div className="relative mt-12 desk:mt-10">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" className="decor absolute -left-[10%] -top-4 h-10 w-[120%]">
            <path d="M0 8c300 44 900 44 1200 0" fill="none" stroke="#A9683C" strokeWidth="3.5" />
          </svg>

          {count === 0 ? (
            <div className="relative grid items-start gap-8 pt-6 desk:grid-cols-[1fr_35rem_1fr] desk:gap-12">
              <div className="decor sway relative mx-auto hidden h-52 w-48 desk:block desk:translate-y-1">
                <Peg className="left-1/2 -translate-x-1/2" />
                <Fill shape="flower" color="#FFC27A" />
                <Art name="folder" className="absolute left-1/2 top-1/2 w-[54%] -translate-x-1/2 -translate-y-1/2" />
              </div>
              <Reveal>
                <div className="plain relative px-7 py-9 text-center desk:px-12 desk:py-11">
<Paper />
                  <Peg className="left-[16%]" />
                  <Peg className="right-[16%]" />
                  <Art name="page" className="relative mx-auto w-16 desk:w-20" />
                  <h3 className="relative mt-4 text-[1.5rem] desk:text-[1.85rem]">{t.emptyTitle}</h3>
                  <p className="relative mt-3 text-[1.05rem] desk:text-[1.12rem]">{t.emptyText}</p>
                  <a href={waLink(ui[lang].wa.docs)} target="_blank" rel="noopener noreferrer" className="btn btn-leaf relative mt-5">
                    <Icon name="whatsapp" /> {ui[lang].common.write}
                  </a>
                </div>
              </Reveal>
              <div className="decor sway relative mx-auto hidden h-48 w-52 [animation-delay:-3s] desk:block desk:translate-y-1">
                <Peg className="left-1/2 -translate-x-1/2" />
                <Fill shape="cloud" color="#FFFFFF" />
                <Art name="rainbow" className="absolute left-1/2 top-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
          ) : (
            <ul className="relative grid gap-x-7 gap-y-9 pt-6 sm:grid-cols-2 desk:grid-cols-4">
              {media.documents.map((d) => {
                const href = asset(d.src);
                // Word открывается в онлайн-просмотрщике Microsoft, PDF — прямо в браузере
                const view = d.ext === "PDF" ? href : SITE_URL.startsWith("https://") ? `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(SITE_URL + d.src)}` : "";
                return (
                  <li key={d.src} className="plain relative flex flex-col px-6 pb-9 pt-8">
<Paper />
                    <Peg className="left-1/2 -translate-x-1/2" />
                    <span className="blobby relative self-start bg-peach px-3 py-1 text-[0.9rem] font-bold text-ink">{d.ext}</span>
                    <h3 className="relative mt-3 break-words text-[1.2rem]">{d.title}</h3>
                    <p className="relative mb-4 mt-1 text-[0.95rem]">{d.kb > 1023 ? `${(d.kb / 1024).toFixed(1)} MB` : `${d.kb} KB`}</p>
                    <div className="relative mt-auto flex flex-wrap gap-2">
                      {view && (
                        <a href={view} target="_blank" rel="noopener noreferrer" className="btn btn-orange !px-4">
                          <Icon name="eye" /> {t.view}
                        </a>
                      )}
                      <a href={href} download className="btn btn-milk !bg-butter !px-4">
                        <Icon name="download" /> {t.download}
                      </a>
                    </div>
                  </li>
                );
              })}
              {links.map((d) => (
                <li key={d.url} className="plain relative flex flex-col px-6 pb-9 pt-8">
<Paper />
                  <Peg className="left-1/2 -translate-x-1/2" />
                  <span className="blobby relative self-start bg-sprout px-3 py-1 text-[0.9rem] font-bold text-ink">{t.cloud}</span>
                  <h3 className="relative mb-4 mt-3 break-words text-[1.2rem]">{d.title[lang]}</h3>
                  <a href={d.url} target="_blank" rel="noopener noreferrer" className="btn btn-orange relative mt-auto self-start !px-4">
                    <Icon name="external" /> {t.view}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
