"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/config/kindergarten";

/**
 * Выбор посетителя (язык и версия для слабовидящих) хранится в localStorage.
 * Язык меняется ТОЛЬКО кнопкой KZ/RU: ни браузер, ни система, ни геолокация не опрашиваются.
 */
export const LANG_KEY = "aishabibik:lang";
export const A11Y_KEY = "aishabibik:a11y";

export type A11yLevel = 0 | 1 | 2 | 3;

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
};

// Запасное хранилище: в приватном режиме localStorage может быть недоступен
const memory: Record<string, string> = {};
const read = (key: string) => {
  try {
    return localStorage.getItem(key) ?? memory[key] ?? "";
  } catch {
    return memory[key] ?? "";
  }
};
const write = (key: string, value: string) => {
  memory[key] = value;
  try {
    localStorage.setItem(key, value);
  } catch {}
  listeners.forEach((fn) => fn());
};

export const useLang = (): Lang =>
  useSyncExternalStore<Lang>(subscribe, () => (read(LANG_KEY) === "ru" ? "ru" : "kk"), () => "kk");

export const setLang = (lang: Lang) => write(LANG_KEY, lang);

const level = (): A11yLevel => {
  const n = Number(read(A11Y_KEY));
  return n === 1 || n === 2 || n === 3 ? n : 0;
};
export const useA11y = (): A11yLevel => useSyncExternalStore<A11yLevel>(subscribe, level, () => 0);
export const setA11y = (value: A11yLevel) => write(A11Y_KEY, String(value));

/** Выполняется до отрисовки: страница не мигает казахской или обычной версией. */
export const bootScript = `(function(){var d=document.documentElement;try{var a=+localStorage.getItem("${A11Y_KEY}");if(a>=1&&a<=3)d.dataset.a11y=a;if(localStorage.getItem("${LANG_KEY}")==="ru"){d.dataset.boot="";setTimeout(function(){delete d.dataset.boot},2500)}}catch(e){}})()`;
