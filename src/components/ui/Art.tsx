import { asset } from "@/lib/media";

/** Прозрачная иллюстрация из public/images/art. Декоративная: скрыта от скринридеров. */
export default function Art({ name, className = "", eager }: { name: string; className?: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`/images/art/${name}.webp`)}
      alt=""
      width={256}
      height={256}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`decor pointer-events-none h-auto select-none ${className}`}
    />
  );
}
