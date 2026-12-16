import type { ReactNode } from "react";

/** Заголовок раздела с подзаголовком; украшение у каждого раздела своё. */
export default function Heading({ id, title, lead, className = "", children }: { id: string; title: string; lead?: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`relative ${className}`}>
      <h2 id={`${id}-title`} className="relative inline-block text-[2.15rem] sm:text-[2.7rem] desk:text-[3.1rem]">
        {title}
        {children}
      </h2>
      {lead && <p className="mt-2 max-w-[34rem] text-[1.05rem] desk:text-[1.12rem]">{lead}</p>}
    </div>
  );
}
