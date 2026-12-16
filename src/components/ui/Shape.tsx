import type { ReactNode } from "react";
import { asset, type Photo } from "@/lib/media";
import { shapes, type ShapeName } from "@/lib/shapes";

/** Все маски страницы в одном месте. */
export function ClipDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        {Object.entries(shapes).map(([name, d]) => (
          <clipPath key={name} id={`clip-${name}`} clipPathUnits="objectBoundingBox">
            <path d={d} />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}

/** Цветная фигура, растянутая на весь родительский блок. */
export function Fill({ shape, color, className = "" }: { shape: ShapeName; color: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 1 1"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`decor pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`}
    >
      <path d={shapes[shape]} fill={color} />
    </svg>
  );
}

type Props = {
  shape: ShapeName;
  photo: Photo;
  alt: string;
  /** Цвет подложки, выглядывающей из-под фото. */
  back?: string;
  backClass?: string;
  position?: string;
  className?: string;
  eager?: boolean;
  thumb?: boolean;
  children?: ReactNode;
};

/** Фото в фигурной рамке с цветной подложкой. */
export function ShapedPhoto({ shape, photo, alt, back, backClass = "", position = "50% 50%", className = "", eager, thumb, children }: Props) {
  return (
    <div className={`${/(^|\s)absolute(\s|$)/.test(className) ? "" : "relative"} ${className}`}>
      {back && <Fill shape={shape} color={back} className={backClass} />}
      <div className="absolute inset-0" style={{ clipPath: `url(#clip-${shape})` }}>
        {children ?? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset(thumb ? photo.thumb : photo.src)}
            alt={alt}
            width={photo.w}
            height={photo.h}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            decoding="async"
            className="h-full w-full object-cover"
            style={{ objectPosition: position }}
          />
        )}
      </div>
    </div>
  );
}
