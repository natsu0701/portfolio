import type { StaticImageData } from "next/image";
import tteugaeThumbnail from "@/assets/tteugae/thumbnail.webp";
import uniBotThumbnail from "@/assets/unibot/thumbnail.webp";

export type PhaseId = "discover" | "define" | "ideate" | "solution";

export type Phase = {
  id: PhaseId;
  label: string;
  ko: string;
  summary: string;
  points: { title: string; body: string }[];
};

export type Work = {
  slug: string;
  year: string;
  tag: string;
  title: string;
  summary: string;
  role: string;
  focus: string;
  tools: string[];
  href: string;
  thumbnail: StaticImageData;
  thumbnailAlt: string;
  coverClass: string;
  phases: Phase[];
};

export const works: Work[] = [
  {
    slug: "tteugae-together",
    year: "2025",
    tag: "Service Design",
    title: "뜨개러투게더",
    summary:
      "뜨개러와 소통하며 뜨개질의 진입장벽을 낮추고, 기록 관리를 돕는 뜨개 보조 애플리케이션.",
    role: "기획 · UI/UX 디자인",
    focus: "커뮤니티 · 온보딩 · 콘텐츠 큐레이션",
    tools: ["Figma", "Photoshop", "Illustrator"],
    href: "/projects/tteugae-together",
    thumbnail: tteugaeThumbnail,
    thumbnailAlt: "뜨개러투게더 썸네일. 로고와 휴대폰 목업, 실뭉치 캐릭터가 있는 캡스톤 디자인.",
    coverClass: "bg-[#f3b7b0]",
    phases: [
      {
        id: "discover",
        label: "Discover",
        ko: "발견",
        summary:
          "혼자 뜨개를 시작하는 사람과 숙련된 뜨개러가 서로 만나지 못하는 지점을 먼저 살펴봤습니다.",
        points: [
          {
            title: "흩어진 정보",
            body: "패턴, 도구, 질문의 답이 여러 채널에 나뉘어 있어 시작의 문턱이 높았습니다.",
          },
          {
            title: "연결의 부재",
            body: "초심자와 숙련자가 같은 흐름 안에서 경험을 나누기 어려운 구조였습니다.",
          },
          {
            title: "관찰한 니즈",
            body: "패턴을 찾고, 진행을 기록하고, 커뮤니티와 교류하는 일이 하나의 경험으로 이어져야 했습니다.",
          },
        ],
      },
      {
        id: "define",
        label: "Define",
        ko: "정의",
        summary:
          "리서치에서 보인 니즈를 핵심 목표와 과업으로 좁혀, 서비스가 풀어야 할 문제를 문장으로 고정했습니다.",
        points: [
          {
            title: "설계 목표",
            body: "함께 만들고 나누는 경험을 중심으로, 뜨개를 시작하는 진입 장벽을 낮춥니다.",
          },
          {
            title: "핵심 과업",
            body: "패턴 탐색, 진행 기록, 커뮤니티 교류를 끊기지 않는 하나의 흐름으로 묶습니다.",
          },
          {
            title: "범위",
            body: "온보딩, 콘텐츠 큐레이션, 커뮤니티를 이번 설계의 초점으로 두었습니다.",
          },
        ],
      },
      {
        id: "ideate",
        label: "Ideate",
        ko: "발상",
        summary:
          "정의된 시나리오를 화면의 위계로 풀어, 정보가 따뜻하면서도 읽히도록 조형을 탐색했습니다.",
        points: [
          {
            title: "시나리오 고정",
            body: "핵심 사용자 흐름을 먼저 정한 뒤, 그 흐름을 받치는 화면만 구체화했습니다.",
          },
          {
            title: "시각 계층",
            body: "카드, 리스트, 디테일 화면의 정보 밀도를 나눠 탐색과 몰입을 구분했습니다.",
          },
          {
            title: "브랜드 톤",
            body: "따뜻한 인상을 유지하면서도 정보가 먼저 읽히도록 절제된 조형 언어를 골랐습니다.",
          },
        ],
      },
      {
        id: "solution",
        label: "Solution",
        ko: "해결",
        summary:
          "콘셉트와 화면이 어긋나지 않도록 정보 구조와 시각 시스템을 하나의 경험으로 정리했습니다.",
        points: [
          {
            title: "시각 시스템",
            body: "절제된 컬러와 타이포그래피로 브랜드 톤과 정보 위계를 함께 고정했습니다.",
          },
          {
            title: "경험의 뼈대",
            body: "패턴 탐색에서 진행 기록, 커뮤니티 교류까지 같은 구조 안에서 이어지게 설계했습니다.",
          },
          {
            title: "역할과 도구",
            body: "기획과 UI/UX 디자인을 맡았고, Figma · Photoshop · Illustrator로 산출물을 만들었습니다.",
          },
        ],
      },
    ],
  },
  {
    slug: "uni-bot",
    year: "",
    tag: "AI Service",
    title: "Uni-Bot",
    summary:
      "캠퍼스의 모든 정보, 찾지 말고 물어보세요. 학교 검색부터 학사 규정 채팅, 출처 PDF까지 잇는 학사 행정 AI 비서입니다.",
    role: "UI/UX 디자인",
    focus: "학사 행정 · 채팅 · 관리 콘솔",
    tools: ["UI 디자인", "3D 캐릭터"],
    href: "/projects/uni-bot",
    thumbnail: uniBotThumbnail,
    thumbnailAlt: "Uni-Bot 썸네일. 보라색 배경의 학사 행정 AI 비서와 로봇 캐릭터.",
    coverClass: "bg-[#6d4bff]",
    phases: [
      {
        id: "discover",
        label: "Discover",
        ko: "발견",
        summary:
          "학사 정보는 학교와 문서마다 흩어져 있어, 원하는 규정을 찾기 전에 어디를 봐야 하는지부터 막힙니다.",
        points: [
          {
            title: "흩어진 학사 정보",
            body: "규정, 장학, 일정처럼 자주 묻는 내용이 공지와 PDF 여러 곳에 나뉘어 있습니다.",
          },
          {
            title: "학교마다 다른 문서",
            body: "같은 질문이라도 학교에 따라 근거 문서가 달라, 학교를 먼저 정해야 답이 맞습니다.",
          },
          {
            title: "질문으로 시작",
            body: "시작 화면은 검색창을 헤매기보다 캠퍼스의 정보를 물어보게 안내합니다.",
          },
        ],
      },
      {
        id: "define",
        label: "Define",
        ko: "정의",
        summary:
          "사용자가 학교를 고르고 질문하면, 답은 출처와 함께 나오고 그 출처의 PDF까지 이어져야 합니다.",
        points: [
          {
            title: "학교 선택",
            body: "이용할 학교를 고른 뒤에만 그 학교의 학사 정보를 묻도록 범위를 고정했습니다.",
          },
          {
            title: "출처가 있는 답",
            body: "채팅 답변은 출처 칩으로 근거를 보여주고, 칩에서 해당 PDF로 이동합니다.",
          },
          {
            title: "관리자의 문서",
            body: "문서를 올리고 임베딩과 검증 상태를 보는 관리 콘솔이 답변의 재료를 담당합니다.",
          },
        ],
      },
      {
        id: "ideate",
        label: "Ideate",
        ko: "발상",
        summary:
          "첫 질문을 쉽게 시작하고, 채팅과 근거 문서를 한 화면에서 오갈 수 있게 화면을 나눴습니다.",
        points: [
          {
            title: "듀얼 뷰",
            body: "왼쪽 채팅과 오른쪽 PDF를 나란히 두어, 답을 읽다 바로 원문으로 넘어가게 했습니다.",
          },
          {
            title: "추천 질문",
            body: "자주 묻는 질문을 미리 보여 주어, 빈 입력창 앞에서 멈추지 않게 했습니다.",
          },
          {
            title: "서비스의 얼굴",
            body: "Uni-Bot 캐릭터로 학사 행정 비서를 하나의 모습으로 알아보게 했습니다.",
          },
        ],
      },
      {
        id: "solution",
        label: "Solution",
        ko: "해결",
        summary:
          "시작, 채팅, 관리가 같은 보라색 톤과 캐릭터 안에서 이어지도록 화면을 정리했습니다.",
        points: [
          {
            title: "시작과 학교 선택",
            body: "학교 검색으로 캠퍼스를 고르면, 그 학교의 정보에 대해 채팅을 시작합니다.",
          },
          {
            title: "채팅에서 PDF로",
            body: "답변의 출처 칩을 누르면 학사 규정 PDF로 이동해 근거를 바로 확인할 수 있습니다.",
          },
          {
            title: "관리자 콘솔",
            body: "문서 등록, 임베딩, 검증 통과율과 학습된 문서 목록을 한 대시보드에서 봅니다.",
          },
        ],
      },
    ],
  },
];

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}
