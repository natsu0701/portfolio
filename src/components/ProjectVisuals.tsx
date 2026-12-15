"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import uniThumbnail from "@/assets/unibot/thumbnail.webp";
import admin from "@/assets/unibot/admin.webp";
import start from "@/assets/unibot/start.webp";
import character from "@/assets/unibot/character.webp";
import chat from "@/assets/unibot/chat.webp";
import amhoThumbnail from "@/assets/amhobox/thumbnail.webp";
import features from "@/assets/amhobox/features.webp";
import overview from "@/assets/amhobox/overview.webp";
import background from "@/assets/amhobox/background.webp";
import problem from "@/assets/amhobox/problem.webp";
import affinity from "@/assets/amhobox/affinity.webp";
import menu from "@/assets/amhobox/menu.webp";
import system from "@/assets/amhobox/system.webp";
import figmaThumbnail from "@/assets/figma-bloom/thumbnail.webp";
import figmaBoard from "@/assets/figma-bloom/board.webp";
import { WorkVisuals } from "@/components/WorkVisuals";
import { Icon } from "@/components/m3";

type Frame = { src: StaticImageData; alt: string; caption: string };

const uniFrames: Frame[] = [
  {
    src: uniThumbnail,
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

const amhoFrames: Frame[] = [
  {
    src: amhoThumbnail,
    alt: "AMHOBOX 썸네일. 데이터 자산 통합 관리 앱과 휴대폰 홈 화면.",
    caption: "썸네일",
  },
  {
    src: features,
    alt: "AMHOBOX 기능. 데이터 관리, 아이콘, 태그, 그룹, 상속 화면.",
    caption: "주요 기능",
  },
  {
    src: overview,
    alt: "AMHOBOX 개요. 암호와 계정을 유산처럼 남기는 서비스 소개와 홈, 상세 화면.",
    caption: "개요",
  },
  {
    src: background,
    alt: "AMHOBOX 배경. 데이터 관리와 상속 필요, 디지털 자산 가치에 대한 자료.",
    caption: "배경",
  },
  {
    src: problem,
    alt: "AMHOBOX 문제 정의. 암호 생성, 데이터 관리, 데이터 상속과 프로젝트 목표.",
    caption: "문제 정의",
  },
  {
    src: affinity,
    alt: "AMHOBOX 어피니티. 계정, 파일, 상속, 공유, 보안으로 묶은 요구.",
    caption: "어피니티",
  },
  {
    src: menu,
    alt: "AMHOBOX 메뉴 트리. 홈을 중심으로 알림, 타일, 공유, 암호, 검색이 이어진다.",
    caption: "메뉴 트리",
  },
  {
    src: system,
    alt: "AMHOBOX 디자인 시스템. 배경색, 포인트 블루, Pretendard와 Inter, 버튼.",
    caption: "디자인 시스템",
  },
];

function ImageFrames({ frames }: { frames: Frame[] }) {
  const [zoomed, setZoomed] = useState<Frame | null>(null);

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

const figmaFrames: Frame[] = [
  {
    src: figmaThumbnail,
    alt: "피우고, 그리고, 마무리! 썸네일. 온실 잔디 위를 오가는 피그마 도형과 Han Dayoung 프레임.",
    caption: "썸네일",
  },
  {
    src: figmaBoard,
    alt: "피우고, 그리고, 마무리! 전체 보드. 피그마 소개, 스토리보드, 스타일 프레임, 크레딧.",
    caption: "전체 보드",
  },
];

function UniBotVisuals() {
  return <ImageFrames frames={uniFrames} />;
}

function AmhoboxVisuals() {
  return <ImageFrames frames={amhoFrames} />;
}

function FigmaBloomVisuals() {
  return <ImageFrames frames={figmaFrames} />;
}

export function ProjectVisuals({ slug }: { slug: string }) {
  if (slug === "uni-bot") return <UniBotVisuals />;
  if (slug === "amhobox") return <AmhoboxVisuals />;
  if (slug === "figma-bloom") return <FigmaBloomVisuals />;
  return <WorkVisuals />;
}
