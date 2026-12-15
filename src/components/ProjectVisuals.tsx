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
import gardenThumbnail from "@/assets/garden/thumbnail.webp";
import gardenConcept from "@/assets/garden/concept.webp";
import gardenSynopsis from "@/assets/garden/synopsis.webp";
import gardenDan from "@/assets/garden/dan.webp";
import gardenSeol from "@/assets/garden/seol.webp";
import gardenGod from "@/assets/garden/god.webp";
import gardenScenes from "@/assets/garden/frames.webp";
import { WorkVisuals } from "@/components/WorkVisuals";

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

function ImageFrames({ frames, hideFirst = false }: { frames: Frame[]; hideFirst?: boolean }) {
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

  const visible = hideFirst ? frames.slice(1) : frames;

  return (
    <div className="flex flex-col bg-black">
      {visible.map((frame) => (
        <figure key={frame.caption} className="relative">
          <button type="button" className="block w-full text-left" onClick={() => setZoomed(frame)}>
            <Image src={frame.src} alt={frame.alt} className="h-auto w-full" sizes="100vw" />
          </button>
          <figcaption className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white">
            {frame.caption}
          </figcaption>
        </figure>
      ))}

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
            <Image src={zoomed.src} alt={zoomed.alt} className="h-auto w-full" sizes="100vw" />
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

const gardenFrames: Frame[] = [
  {
    src: gardenThumbnail,
    alt: "망각의 정원 타이틀. 푸른 모란 사이의 흰 글자와 안식을 위한 이들의 여정.",
    caption: "썸네일",
  },
  {
    src: gardenConcept,
    alt: "망각의 정원 콘셉트. 49일의 사유와 시듦을 실패로 보지 않는 이야기.",
    caption: "콘셉트",
  },
  {
    src: gardenSynopsis,
    alt: "망각의 정원 시놉시스. 단과 망자들이 원하는 방식으로 삶을 마무리하려 한다.",
    caption: "시놉시스",
  },
  {
    src: gardenDan,
    alt: "단 캐릭터 시트. 흰 도복의 전신, 턴어라운드, 표정.",
    caption: "단",
  },
  {
    src: gardenSeol,
    alt: "설설 캐릭터 시트. 은발과 꽃 장식, 턴어라운드와 표정.",
    caption: "설설",
  },
  {
    src: gardenGod,
    alt: "망각의 신 캐릭터. 모란 위의 신과 라인, 얼굴 디테일.",
    caption: "망각의 신",
  },
  {
    src: gardenScenes,
    alt: "망각의 정원 장면. 숲, 대면, 군중, 마지막 컷까지 아홉 장면.",
    caption: "장면",
  },
];

function UniBotVisuals({ hideFirst }: { hideFirst?: boolean }) {
  return <ImageFrames frames={uniFrames} hideFirst={hideFirst} />;
}

function AmhoboxVisuals({ hideFirst }: { hideFirst?: boolean }) {
  return <ImageFrames frames={amhoFrames} hideFirst={hideFirst} />;
}

function FigmaBloomVisuals({ hideFirst }: { hideFirst?: boolean }) {
  return <ImageFrames frames={figmaFrames} hideFirst={hideFirst} />;
}

function GardenVisuals({ hideFirst }: { hideFirst?: boolean }) {
  return <ImageFrames frames={gardenFrames} hideFirst={hideFirst} />;
}

export function ProjectVisuals({ slug, hideFirst = false }: { slug: string; hideFirst?: boolean }) {
  if (slug === "uni-bot") return <UniBotVisuals hideFirst={hideFirst} />;
  if (slug === "amhobox") return <AmhoboxVisuals hideFirst={hideFirst} />;
  if (slug === "figma-bloom") return <FigmaBloomVisuals hideFirst={hideFirst} />;
  if (slug === "garden-of-oblivion") return <GardenVisuals hideFirst={hideFirst} />;
  return <WorkVisuals hideFirst={hideFirst} />;
}
