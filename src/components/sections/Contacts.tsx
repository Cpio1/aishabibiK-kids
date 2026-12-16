"use client";

import type { ReactNode } from "react";
import { kindergarten as k, map2gisEmbed, waLink } from "@/config/kindergarten";
import { ui } from "@/i18n/ui";
import { asset } from "@/lib/media";
import { useLang } from "@/lib/prefs";
import type { ShapeName } from "@/lib/shapes";
import { Blossom, Cloud, Divider } from "../decor/Decor";
import Art from "../ui/Art";
import Heading from "../ui/Heading";
import Icon, { type IconName } from "../ui/Icon";
import { Fill } from "../ui/Shape";

function Row({ icon, shape, color, label, children }: { icon: IconName; shape: ShapeName; color: string; label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="relative grid h-14 w-14 shrink-0 place-items-center text-ink desk:h-[3.9rem] desk:w-[3.9rem]">
        <Fill shape={shape} color={color} />
        <Icon name={icon} className="relative h-6 w-6" />
      </span>
      <div className="min-w-0">
        <dt className="text-[0.98rem]">{label}</dt>
        <dd className="text-[1.12rem] font-bold leading-snug text-ink desk:text-[1.2rem]">{children}</dd>
      </div>
    </div>
  );
}

export default function Contacts() {
  const lang = useLang();
  const t = ui[lang].contacts;
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <section id="contacts" tabIndex={-1} aria-labelledby="contacts-title" className="screen overflow-x-clip bg-[linear-gradient(#FFB95C,#FFCB85)] !pb-0 desk:justify-between">
      <Divider edge="hills" color="#FFB95C" className="h-8 -scale-x-100 desk:h-12" />
      <div className="wrap grid items-center gap-9 desk:flex-1 desk:grid-cols-[0.92fr_1.08fr] desk:gap-14">
        <div>
          <Heading id="contacts" title={ui[lang].nav.contacts} lead={t.lead} className="[&_p]:text-ink">
            <Blossom className="-right-14 -top-2 w-11 desk:-right-18 desk:w-14" />
          </Heading>
          <p className="mt-4 font-display text-[1.4rem] font-extrabold leading-tight text-ink desk:text-[1.65rem]">{k.fullName[lang]}</p>
          <dl className="mt-4 grid gap-3.5 text-ink">
            <Row icon="pin" shape="drop" color="#FFF5E6" label={t.address}>{k.address[lang]}</Row>
            <Row icon="phone" shape="flower" color="#FFE27E" label={t.phone}>
              <a href={k.phoneHref} className="whitespace-nowrap hover:underline">{k.phone}</a>
            </Row>
            <Row icon="clock" shape="sun" color="#FFF5E6" label={t.hours}>{k.hours}</Row>
            <Row icon="instagram" shape="blobB" color="#FFE27E" label="Instagram">
              <a href={k.instagram} {...ext} className="hover:underline">{k.instagramHandle}</a>
            </Row>
          </dl>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <a href={k.phoneHref} className="btn btn-milk !px-4 desk:!px-5"><Icon name="phone" /> {t.call}</a>
            <a href={waLink(ui[lang].wa.ask)} {...ext} className="btn btn-leaf !px-4 desk:!px-5"><Icon name="whatsapp" /> WhatsApp</a>
            <a href={k.instagram} {...ext} className="btn btn-milk col-span-2 !px-4 desk:!px-5"><Icon name="instagram" /> Instagram</a>
          </div>
        </div>

        <div className="relative">
          <div className="relative h-[21rem] desk:h-[28.5rem]">
            <Fill shape="frame" color="#FFF5E6" className="-rotate-2 scale-[1.045]" />
            <div className="absolute inset-0 overflow-hidden bg-milk [border-radius:1.4rem_7rem_1.8rem_6rem/1.6rem_5rem_2rem_4.5rem]">
              <iframe title={t.mapTitle} src={map2gisEmbed()} loading="lazy" className="h-full w-full border-0" allowFullScreen />
            </div>
            <Cloud className="drift -right-3 -top-9 h-12 w-24 desk:-right-9 desk:-top-8 desk:w-28" />
            <Art name="ladybug" className="absolute -bottom-3 -left-2 w-12 rotate-12 desk:w-16" />
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href={k.map.route} {...ext} className="btn btn-orange"><Icon name="route" /> {t.route}</a>
            <a href={k.map.url} {...ext} className="btn btn-milk"><Icon name="external" /> {t.open2gis}</a>
          </div>
        </div>
      </div>

      {/* Подвал на холме */}
      <footer className="relative mt-8 pt-10 desk:mt-2 desk:pt-12">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" className="decor absolute inset-0 h-full w-full">
          <path d="M0 120V46C240 4 480 22 760 40s440 18 680-24v104z" fill="#FF9A3D" />
        </svg>
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 pb-4 text-[0.98rem] font-semibold text-ink">
          <p>{k.legalName[lang]}</p>
          <a href={asset("/credits.txt")} {...ext} className="py-2 underline underline-offset-4">{t.credits}</a>
        </div>
      </footer>
    </section>
  );
}
