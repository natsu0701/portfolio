"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { CaseStudyPhases } from "@/components/CaseStudyPhases";
import { DoubleDiamond } from "@/components/DoubleDiamond";
import { ProjectVisuals } from "@/components/ProjectVisuals";
import { RelatedProjects } from "@/components/RelatedProjects";
import { canGoBack } from "@/components/SiteHistory";
import type { Work } from "@/data/works";

function leaveProject(router: ReturnType<typeof useRouter>) {
  if (canGoBack()) {
    router.back();
    return;
  }
  router.push("/#work");
}

export function ProjectStudy({ work }: { work: Work }) {
  const router = useRouter();

  function onLeave() {
    leaveProject(router);
  }

  return (
    <article className="bg-surface">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between p-4">
        <button
          type="button"
          onClick={onLeave}
          className="pointer-events-auto inline-flex h-10 items-center gap-1.5 rounded-full bg-white/92 px-4 text-sm font-medium text-black shadow-[0_1px_4px_rgba(0,0,0,0.28)] backdrop-blur"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              d="M14.5 6.5 9 12l5.5 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          이전
        </button>
        <button
          type="button"
          onClick={onLeave}
          aria-label="닫기"
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-black shadow-[0_1px_4px_rgba(0,0,0,0.28)] backdrop-blur"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              d="M7 7l10 10M17 7 7 17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <section className="relative h-[100dvh] w-full bg-black">
        <Image
          src={work.thumbnail}
          alt={work.thumbnailAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-6 pt-24 pb-8 text-white md:px-12">
          <p className="text-xs font-medium tracking-[0.16em] uppercase">{work.tag}</p>
          <h1 className="mt-2 max-w-3xl text-3xl font-medium leading-tight tracking-tight md:text-5xl">
            {work.title}
          </h1>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[760px] px-6 py-14 md:py-20">
        <p className="text-lg leading-8 text-on-surface md:text-xl">{work.summary}</p>
        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {[
            { label: "Role", value: work.role },
            { label: "Focus", value: work.focus },
            { label: "Tools", value: work.tools.join(" · ") },
          ].map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-medium tracking-[0.14em] text-on-surface-variant uppercase">
                {item.label}
              </dt>
              <dd className="mt-2 text-sm font-medium leading-6 text-on-surface">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ProjectVisuals slug={work.slug} hideFirst />

      <div className="mx-auto w-full max-w-[760px] px-6 py-16 md:py-24">
        <DoubleDiamond />
        <div className="mt-14">
          <CaseStudyPhases work={work} idPrefix="page-" />
        </div>
      </div>
      <RelatedProjects currentSlug={work.slug} />
    </article>
  );
}
