import Image from "next/image";
import Link from "next/link";
import { works } from "@/data/works";

export function WorkSection() {
  return (
    <section id="work" className="bg-surface" aria-labelledby="work-title">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-6 md:pt-24">
        <p className="mb-3 text-sm font-medium text-on-surface-variant">Selected work</p>
        <h2
          id="work-title"
          className="text-[2rem] font-medium leading-tight tracking-tight text-on-surface md:text-4xl"
        >
          Work
        </h2>
      </div>

      <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        {works.map((work, index) => {
          const featured = index === 0;
          return (
            <li key={work.slug} className={featured ? "sm:col-span-2" : ""}>
              <Link
                href={work.href}
                className={`group relative block overflow-hidden bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white ${
                  featured ? "aspect-[4/5] sm:aspect-[16/8]" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={work.thumbnail}
                  alt={work.thumbnailAlt}
                  fill
                  priority={featured}
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes={featured ? "100vw" : "(min-width: 640px) 50vw, 100vw"}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
                  <span className="text-xs font-medium tracking-[0.14em] uppercase">{work.tag}</span>
                  <span
                    className={`mt-2 block font-medium leading-tight tracking-tight ${
                      featured ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
                    }`}
                  >
                    {work.title}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
