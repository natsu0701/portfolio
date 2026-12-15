import Image from "next/image";
import Link from "next/link";
import { works } from "@/data/works";

export function RelatedProjects({ currentSlug }: { currentSlug: string }) {
  const others = works.filter((work) => work.slug !== currentSlug);
  if (others.length === 0) return null;

  return (
    <section className="bg-black" aria-labelledby="related-title">
      <div className="px-6 pt-14 pb-6 md:px-10">
        <p className="text-sm font-medium tracking-[0.14em] text-white/70 uppercase">More work</p>
        <h2 id="related-title" className="mt-2 text-3xl font-medium tracking-tight text-white">
          다른 프로젝트
        </h2>
      </div>
      <ul className="grid grid-cols-2 gap-1">
        {others.map((work) => (
          <li key={work.slug}>
            <Link
              href={work.href}
              className="group relative block aspect-[4/5] overflow-hidden bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:aspect-[16/10]"
            >
              <Image
                src={work.thumbnail}
                alt=""
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
                sizes="(min-width: 640px) 50vw, 50vw"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                <span className="text-xs font-medium tracking-[0.14em] uppercase">{work.tag}</span>
                <span className="mt-1 block text-lg font-medium leading-tight sm:text-2xl">{work.title}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
