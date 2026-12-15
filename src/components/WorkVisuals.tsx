"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import thumbnail from "@/assets/tteugae/thumbnail.webp";
import poster1 from "@/assets/tteugae/poster-1.webp";
import poster2 from "@/assets/tteugae/poster-2.webp";
import screenHome from "@/assets/tteugae/screen-home.webp";
import screenBag from "@/assets/tteugae/screen-bag.webp";
import screenGauge from "@/assets/tteugae/screen-gauge.webp";

const screens: { src: StaticImageData; alt: string; caption: string }[] = [
  {
    src: screenHome,
    alt: "뜨개러투게더 홈 화면. 벤쿠버 가디건 진행 카드와 뜨개 도구가 보인다.",
    caption: "홈화면",
  },
  {
    src: screenBag,
    alt: "뜨개 가방 화면. 실 카테고리와 진행 중인 프로젝트 23%가 보인다.",
    caption: "뜨개 가방",
  },
  {
    src: screenGauge,
    alt: "게이지 계산 화면. 10cm 코 수와 목표 길이로 필요한 코를 계산한다.",
    caption: "게이지",
  },
];

export function WorkThumbnail({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={thumbnail}
      alt="뜨개러투게더 썸네일. 로고와 휴대폰 목업, 실뭉치 캐릭터가 있는 캡스톤 디자인."
      className={className}
      priority={priority}
      sizes="(min-width: 768px) 640px, 100vw"
    />
  );
}

export function WorkVisuals({ hideFirst = false }: { hideFirst?: boolean }) {
  const [zoomed, setZoomed] = useState<StaticImageData | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setZoomed(null);
    }
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [zoomed]);

  return (
    <div className="flex flex-col bg-black">
      {hideFirst ? null : (
        <figure className="relative">
          <WorkThumbnail className="h-auto w-full" priority />
          <figcaption className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white">
            썸네일
          </figcaption>
        </figure>
      )}

      <figure className="relative">
        <Image
          src={poster1}
          alt="뜨개러투게더 포스터. 태블릿 가이드와 뜨개질의 진입장벽을 낮추는 서비스 소개."
          className="h-auto w-full"
          sizes="100vw"
        />
        <figcaption className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white">
          포스터
        </figcaption>
      </figure>

      <figure className="relative">
        <button
          type="button"
          className="block w-full text-left"
          onClick={() => setZoomed(poster2)}
        >
          <Image
            src={poster2}
            alt="뜨개러투게더 내용 포스터. 배경, 문제, 인사이트, 페르소나, 사용자 조사, 스타일 가이드, 더블 다이아몬드."
            className="h-auto w-full"
            sizes="100vw"
          />
        </button>
        <figcaption className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white">
          내용 포스터
        </figcaption>
      </figure>

      <ul className="grid grid-cols-1 gap-1 sm:grid-cols-3">
        {screens.map((screen) => (
          <li key={screen.caption} className="relative">
            <Image src={screen.src} alt={screen.alt} className="h-auto w-full" sizes="(min-width: 640px) 33vw, 100vw" />
            <p className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white">
              {screen.caption}
            </p>
          </li>
        ))}
      </ul>

      {zoomed ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-black">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-end p-4">
            <button
              type="button"
              className="pointer-events-auto inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-black"
              onClick={() => setZoomed(null)}
            >
              닫기
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path d="M7 7l10 10M17 7 7 17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            <Image
              src={zoomed}
              alt="뜨개러투게더 내용 포스터 원본 비율"
              className="h-auto w-full"
              sizes="100vw"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
