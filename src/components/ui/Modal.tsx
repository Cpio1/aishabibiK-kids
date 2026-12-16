"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Окно поверх страницы на нативном <dialog>: фокус остаётся внутри, Escape закрывает,
 * после закрытия фокус возвращается на кнопку, открывшую окно.
 */
export default function Modal({
  open,
  onClose,
  label,
  children,
  full,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  /** На весь экран (просмотр фото). */
  full?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => open && onClose()}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={
        full
          ? "m-0 h-dvh max-h-none w-full max-w-none bg-transparent"
          : "m-auto max-h-[calc(100dvh-1.5rem)] w-[min(46rem,calc(100%-1.5rem))] overflow-visible bg-transparent"
      }
    >
      <AnimatePresence onExitComplete={() => ref.current?.close()}>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: full ? 0 : 26, scale: full ? 1 : 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: full ? 0 : 16, scale: full ? 1 : 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={full ? "h-full" : ""}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
