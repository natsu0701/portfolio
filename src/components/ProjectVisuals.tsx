"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import thumbnail from "@/assets/unibot/thumbnail.webp";
import admin from "@/assets/unibot/admin.webp";
import start from "@/assets/unibot/start.webp";
import character from "@/assets/unibot/character.webp";
import chat from "@/assets/unibot/chat.webp";
import { WorkVisuals } from "@/components/WorkVisuals";
import { Icon } from "@/components/m3";

const frames: { src: StaticImageData; alt: string; caption: string }[] = [
  {
    src: thumbnail,
    alt: "Uni-Bot 썸네일. 학사 행정 AI 비서와 하트를 든 로봇 캐릭터.",
    caption: "썸네일",
  },
  {
    src: admin,
    alt: "Uni-Bot 관리자 페이지. 문서 등록, 임베딩, 검증 통과율과 학습된 문서 목록.",
    caption: "관리자 페이지",
  },
  {
    src: start,
    alt: "Uni-Bot 시작화면. 학교 검색 후 학교를 선택하는 흐름.",
    caption: "시작화면",
  },
  {
    src: character,
    alt: "Uni-Bot 캐릭터 정면, 측면, 후면.",
    caption: "캐릭터",
  },
  {
    src: chat,
    alt: "Uni-Bot 채팅과 학사 규정 PDF. 출처 칩에서 문서로 이동하는 듀얼 뷰.",
    caption: "채팅 · 학사 규정",
  },
];

function UniBotVisuals() {
  const [zoomed, setZoomed] = useState<(typeof frames)[number] | null>(null);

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
    <div className="flex flex-col gap-8">
      {frames.map((frame) => (
        <figure key={frame.caption} className="overflow-hidden rounded-[24px] border border-outline bg-surface">
          <button type="button" className="block w-full text-left" onClick={() => setZoomed(frame)}>
            <Image
              src={frame.src}
              alt={frame.alt}
              className="h-auto w-full"
              sizes="(min-width: 1120px) 1040px, 100vw"
            />
          </button>
          <figcaption className="flex items-center justify-between gap-3 px-5 py-4 text-sm text-on-surface">
            <span>{frame.caption}</span>
            <button
              type="button"
              className="inline-flex items-center gap-1 font-medium hover:underline"
              onClick={() => setZoomed(frame)}
            >
              크게 보기
              <Icon name="arrow_outward" className="text-[18px]" />
            </button>
          </figcaption>
        </figure>
      ))}

      {zoomed ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-black/80 p-4 sm:p-8">
          <div className="mb-3 flex justify-end">
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-surface px-4 text-sm font-medium text-on-surface"
              onClick={() => setZoomed(null)}
            >
              닫기
              <Icon name="close" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            <Image src={zoomed.src} alt={zoomed.alt} className="mx-auto h-auto w-full max-w-[1200px]" />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ProjectVisuals({ slug }: { slug: string }) {
  if (slug === "uni-bot") return <UniBotVisuals />;
  return <WorkVisuals />;
}
