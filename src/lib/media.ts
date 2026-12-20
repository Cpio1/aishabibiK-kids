import raw from "@/generated/media.json";

export type Photo = { src: string; thumb: string; w: number; h: number; placeholder: boolean };
export type DocFile = { src: string; title: string; ext: string; kb: number };
type Media = {
  hero: Photo;
  aboutMain: Photo;
  aboutSmall: Photo;
  aboutVideo: string | null;
  speech: Photo;
  dance: Photo;
  /** photos — свои фото image1…image10 по порядку; rooms/lessons/events — альбомы по папкам. */
  gallery: Record<"photos" | "rooms" | "lessons" | "events", Photo[]>;
  videos: string[];
  documents: DocFile[];
};

export const media = raw as Media;

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Путь к файлу из public/ с учётом подпапки GitHub Pages. */
export const asset = (path: string) => `${BASE}${path}`;
