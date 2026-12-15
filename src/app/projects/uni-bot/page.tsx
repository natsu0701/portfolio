import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectStudy } from "@/components/ProjectStudy";
import { getWork } from "@/data/works";

const work = getWork("uni-bot");

export const metadata: Metadata = {
  title: "Uni-Bot — 한다영 포트폴리오",
  description:
    "학사 행정 AI 비서 Uni-Bot. 학교 검색, 채팅, 출처 PDF, 관리자 콘솔까지 정리한 케이스 스터디입니다.",
};

export default function UniBotPage() {
  if (!work) notFound();
  return <ProjectStudy work={work} />;
}
