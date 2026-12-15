import type { StaticImageData } from "next/image";
import tteugaeThumbnail from "@/assets/tteugae/thumbnail.webp";
import uniBotThumbnail from "@/assets/unibot/thumbnail.webp";
import amhoboxThumbnail from "@/assets/amhobox/thumbnail.webp";
import figmaBloomThumbnail from "@/assets/figma-bloom/thumbnail.webp";
import gardenThumbnail from "@/assets/garden/thumbnail.webp";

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
  {
    slug: "amhobox",
    year: "",
    tag: "UX/UI",
    title: "AMHOBOX",
    summary:
      "흩어진 디지털 자산을 한곳에서 관리하고, 상속인을 지정해 원하는 데이터만 전달하는 통합 관리 애플리케이션입니다.",
    role: "UI/UX 디자인",
    focus: "데이터 관리 · 보안 · 상속",
    tools: ["UI 디자인", "디자인 시스템"],
    href: "/projects/amhobox",
    thumbnail: amhoboxThumbnail,
    thumbnailAlt: "AMHOBOX 썸네일. 데이터 자산 통합 관리 앱과 휴대폰 홈 화면.",
    coverClass: "bg-[#d5d5d5]",
    phases: [
      {
        id: "discover",
        label: "Discover",
        ko: "발견",
        summary:
          "계정, 파일, 사진이 기기마다 흩어져 있고, 그 데이터를 어떻게 남길지에 대한 필요가 함께 보였습니다.",
        points: [
          {
            title: "흩어진 디지털 자산",
            body: "로그인 정보, 사진, 문서가 여러 기기와 서비스에 나뉘어 한 번에 보기 어렵습니다.",
          },
          {
            title: "관리와 상속",
            body: "정리와 보안뿐 아니라, 데이터를 원하는 사람에게 남기는 일까지 하나의 문제로 이어집니다.",
          },
          {
            title: "기대의 충돌",
            body: "기억하기 쉬운 암호와 해킹 위험이 낮은 암호를 동시에 원한다는 점이 설계의 출발이었습니다.",
          },
        ],
      },
      {
        id: "define",
        label: "Define",
        ko: "정의",
        summary:
          "데이터를 모아 관리하고, 상속할 항목만 지정인에게 전달한 뒤 나머지는 자동으로 지우게 범위를 고정했습니다.",
        points: [
          {
            title: "한곳에서 관리",
            body: "여러 종류의 데이터를 모아 분류하고, 필요한 사람에게 전달할 수 있어야 합니다.",
          },
          {
            title: "선별된 상속",
            body: "전부 넘기지 않고 일부만 지정인에게 전달한 뒤, 전달된 데이터는 자동 삭제되길 원합니다.",
          },
          {
            title: "세 가지 과업",
            body: "암호 생성, 데이터 관리, 데이터 상속을 이번 서비스가 풀 문제로 정의했습니다.",
          },
        ],
      },
      {
        id: "ideate",
        label: "Ideate",
        ko: "발상",
        summary:
          "계정, 파일, 상속, 공유, 보안으로 요구를 묶고, 홈을 중심으로 메뉴를 펼쳤습니다.",
        points: [
          {
            title: "분류 도구",
            body: "아이콘, 사용자 태그, 그룹으로 데이터를 나누고 원하는 범위만 공유하게 했습니다.",
          },
          {
            title: "요구의 묶음",
            body: "계정·비밀번호, 파일, 상속·지정인, 공유·연동, 보안·안전성으로 필요한 기능을 나눴습니다.",
          },
          {
            title: "메뉴 구조",
            body: "홈 아래에 알림, 타일, 공유 그룹, 암호 생성, 검색, 내 정보를 두었습니다.",
          },
        ],
      },
      {
        id: "solution",
        label: "Solution",
        ko: "해결",
        summary:
          "등록된 정보를 홈에서 보고, 상세와 상속 설정으로 들어가며, 같은 디자인 시스템으로 화면을 맞췄습니다.",
        points: [
          {
            title: "홈과 상세",
            body: "등록된 정보를 카테고리로 보고, 상세에서는 상속과 디지털 장치 예약을 다룹니다.",
          },
          {
            title: "상속 흐름",
            body: "원하는 사람만 지정해 데이터를 전달하고, 전달 이후의 삭제를 설정에 포함했습니다.",
          },
          {
            title: "디자인 시스템",
            body: "밝은 배경, 어두운 배경, 포인트 블루와 Pretendard·Inter로 버튼과 아이콘을 통일했습니다.",
          },
        ],
      },
    ],
  },
  {
    slug: "figma-bloom",
    year: "",
    tag: "Motion",
    title: "Figma : 피우고, 그리고, 마무리!",
    summary:
      "기획부터 개발까지 이어지는 피그마의 작업 과정을, 협업으로 자라는 온실에 빗대어 표현한 모션 작업입니다.",
    role: "Direction · Design · Animation",
    focus: "모션 · 스토리보드 · 스타일 프레임",
    tools: ["Figma", "Blender", "After Effects", "Photoshop"],
    href: "/projects/figma-bloom",
    thumbnail: figmaBloomThumbnail,
    thumbnailAlt:
      "피우고, 그리고, 마무리! 썸네일. 온실 잔디 위를 오가는 피그마 도형과 Han Dayoung 프레임.",
    coverClass: "bg-[#1f4d24]",
    phases: [
      {
        id: "discover",
        label: "Discover",
        ko: "발견",
        summary:
          "피그마 안에서 기획, 디자인, 개발이 한곳으로 모이는 과정을 작업의 출발로 보았습니다.",
        points: [
          {
            title: "한 공간의 흐름",
            body: "기획부터 개발까지 한곳에서 이어지는 피그마의 올인원 워크플로우를 이야기의 축으로 잡았습니다.",
          },
          {
            title: "피어나는 커서",
            body: "스케치에서 피어나는 3D 커서는 팀원이 실시간으로 연결되어 함께 작업하는 장면을 상징합니다.",
          },
          {
            title: "복잡한 작업 공간",
            body: "오토 레이아웃, 다양한 툴, 플러그인이 한 화면에 겹치며 정돈이 필요한 워크스페이스가 보였습니다.",
          },
        ],
      },
      {
        id: "define",
        label: "Define",
        ko: "정의",
        summary:
          "복잡한 작업 공간을 협업으로 자라는 하나의 온실로 정리하는 이야기로 범위를 고정했습니다.",
        points: [
          {
            title: "온실이라는 비유",
            body: "함께 가꾸는 온실처럼, 연결된 작업이 쌓이며 하나의 공간이 완성되는 과정을 표현합니다.",
          },
          {
            title: "정돈되는 워크스페이스",
            body: "도구와 플러그인으로 어수선한 화면이 하나의 온실로 모여드는 모습을 중심 장면으로 두었습니다.",
          },
          {
            title: "세 단계",
            body: "피우고, 그리고, 마무리. 싹을 틔우고, 장면을 그리고, 하나의 작업으로 끝맺는 순서로 정의했습니다.",
          },
        ],
      },
      {
        id: "ideate",
        label: "Ideate",
        ko: "발상",
        summary:
          "스토리보드로 장면의 순서를 잡고, 스타일 프레임으로 책상과 온실의 톤을 맞췄습니다.",
        points: [
          {
            title: "스토리보드",
            body: "스케치에서 커서가 피어나고, 전송과 협업을 거쳐 화면이 완성되는 컷으로 흐름을 나눴습니다.",
          },
          {
            title: "스타일 프레임",
            body: "작업 책상, 모니터 속 그래픽, 온실이 같은 색과 소품 안에서 이어지도록 프레임을 그렸습니다.",
          },
          {
            title: "도구가 움직이는 화면",
            body: "화살표, 프레임, 스티커, 코멘트가 잔디 위를 오가며 협업의 움직임을 보여 줍니다.",
          },
        ],
      },
      {
        id: "solution",
        label: "Solution",
        ko: "해결",
        summary:
          "히어로, 소개, 스토리보드, 스타일 프레임, 크레딧이 한 스크롤로 이어지게 정리했습니다.",
        points: [
          {
            title: "히어로",
            body: "온실 잔디 위에 피그마의 도형과 프레임을 올려, 협업이 피어나는 첫 장면을 만들었습니다.",
          },
          {
            title: "과정이 보이는 보드",
            body: "피그마 소개 아래에 스토리보드와 스타일 프레임을 두어, 스케치에서 완성 화면까지 따라가게 했습니다.",
          },
          {
            title: "역할과 도구",
            body: "연출, 디자인, 애니메이션을 맡았고, Figma · Blender · After Effects · Photoshop으로 만들었습니다.",
          },
        ],
      },
    ],
  },
  {
    slug: "garden-of-oblivion",
    year: "",
    tag: "Animation",
    title: "망각의 정원",
    summary:
      "안식을 위한 이들의 여정. 시듦과 소멸을 실패가 아닌 삶의 과정으로 바라보는 애니메이션입니다.",
    role: "일러스트 · 애니메이션",
    focus: "세계관 · 캐릭터 · 영상",
    tools: ["Clip Studio Paint", "After Effects", "Flowframes"],
    href: "/projects/garden-of-oblivion",
    thumbnail: gardenThumbnail,
    thumbnailAlt: "망각의 정원 타이틀. 푸른 모란 사이의 흰 글자와 안식을 위한 이들의 여정.",
    coverClass: "bg-[#050818]",
    phases: [
      {
        id: "discover",
        label: "Discover",
        ko: "발견",
        summary:
          "망자가 49일 동안 삶을 돌아보고 마무리하는 사유에서, 시듦을 실패로만 보는 시선을 마주했습니다.",
        points: [
          {
            title: "49일의 사유",
            body: "자신의 삶을 돌아보고 마무리하는 시간에서 작품의 질문이 시작됩니다.",
          },
          {
            title: "피어남과 시듦",
            body: "끝까지 피어나는 것을 성공으로, 시들고 사라지는 것을 실패로 여기는 기준이 보였습니다.",
          },
          {
            title: "함께 있는 순간",
            body: "삶에는 피어나는 순간만이 아니라, 시들고 사라지는 순간도 있습니다.",
          },
        ],
      },
      {
        id: "define",
        label: "Define",
        ko: "정의",
        summary:
          "소멸을 집착에서 벗어나 삶을 마무리하는 과정으로 보고, 스스로 속도와 마지막을 고르는 이야기로 범위를 잡았습니다.",
        points: [
          {
            title: "소멸의 의미",
            body: "시듦을 실패로 두지 않고, 삶의 집착과 번뇌에서 벗어나 편안히 마무리하는 과정으로 봅니다.",
          },
          {
            title: "선택의 자유",
            body: "사회가 정한 성공보다, 각자 자신의 속도로 살고 삶의 마지막을 선택할 수 있기를 이야기합니다.",
          },
          {
            title: "여정의 목표",
            body: "단은 망자들과 함께 신에게 맞서, 원하는 방식으로 삶을 마무리할 자유를 되찾으려 합니다.",
          },
        ],
      },
      {
        id: "ideate",
        label: "Ideate",
        ko: "발상",
        summary:
          "단, 설설, 망각의 신을 세우고, 모란꽃을 빼앗는 정원으로 만개만을 강요하는 세계를 그렸습니다.",
        points: [
          {
            title: "단",
            body: "이승의 태권도 선수였던 단은 저승에서 망각의 신을 알고, 정수를 빼앗기는 설을 막으려 합니다.",
          },
          {
            title: "설설",
            body: "사람을 돕다 저승에 온 설설은 신의 실체를 전한 뒤 정수를 잃고, 유리 꽃을 품은 채 정원에 묻힙니다.",
          },
          {
            title: "망각의 신",
            body: "망자의 가슴에 핀 모란을 공양받아 정수를 흡수하고, 그 일을 안식이라 속이며 영생을 잇습니다.",
          },
        ],
      },
      {
        id: "solution",
        label: "Solution",
        ko: "해결",
        summary:
          "타이틀, 콘셉트, 시놉시스, 캐릭터 시트, 장면이 한 톤의 푸른 화면으로 이어지게 정리했습니다.",
        points: [
          {
            title: "타이틀과 세계",
            body: "푸른 모란 사이의 타이틀 아래, 콘셉트와 시놉시스로 소멸과 선택의 이야기를 먼저 보여 줍니다.",
          },
          {
            title: "캐릭터",
            body: "단, 설설, 망각의 신을 전신과 표정으로 나누어, 여정에 서는 인물을 구분했습니다.",
          },
          {
            title: "장면과 도구",
            body: "밤의 숲과 대면, 군중, 마지막 장면까지 이어 그렸고, Clip Studio Paint · After Effects · Flowframes로 만들었습니다.",
          },
        ],
      },
    ],
  },
];

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}
