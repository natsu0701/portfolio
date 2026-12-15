"use client";

import Image from "next/image";
import Link from "next/link";
import { works, type Work } from "@/data/works";
import { Chip } from "@/components/m3";

const cardClass =
  "flex h-full w-full overflow-hidden rounded-[24px] bg-surface text-left shadow-[0_1px_2px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.08)] transition hover:shadow-[0_2px_6px_rgba(0,0,0,0.16),0_8px_24px_rgba(0,0,0,0.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black";

export function RelatedProjects({
  currentSlug,
  onSelect,
}: {
  currentSlug: string;
  onSelect?: (work: Work) => void;
}) {
  const others = works.filter((work) => work.slug !== currentSlug);
  if (others.length === 0) return null;

  return (
    <section className="mt-16 border-t border-outline pt-10" aria-labelledby="related-title">
      <p className="text-sm font-medium text-on-surface-variant">More work</p>
      <h2 id="related-title" className="mt-2 text-2xl font-medium tracking-tight text-on-surface">
        다른 프로젝트
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {others.map((work) => {
          const body = (
            <>
              <div className={`relative min-h-28 w-32 shrink-0 self-stretch sm:w-40 ${work.coverClass}`}>
                <Image src={work.thumbnail} alt="" fill className="object-cover" sizes="160px" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-4">
                <Chip>{work.tag}</Chip>
                <p className="mt-2 text-base font-medium leading-snug text-on-surface">{work.title}</p>
                <p className="mt-1 line-clamp-2 text-sm leading-5 text-on-surface-variant">{work.summary}</p>
              </div>
            </>
          );

          return (
            <li key={work.slug}>
              {onSelect ? (
                <button type="button" className={cardClass} onClick={() => onSelect(work)}>
                  {body}
                </button>
              ) : (
                <Link href={work.href} className={cardClass}>
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
