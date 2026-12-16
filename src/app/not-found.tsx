import { asset } from "@/lib/media";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-content-center justify-items-center gap-4 p-6 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/images/art/snail.webp")} alt="" width={140} height={140} loading="lazy" />
      <h1 className="text-4xl">Бұл бет табылмады</h1>
      <p>Страница не найдена</p>
      <a className="btn btn-orange" href={asset("/")}>«АйшабибіК» балабақшасы</a>
    </main>
  );
}
