import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectStudy } from "@/components/ProjectStudy";
import { getWork } from "@/data/works";

const work = getWork("tteugae-together");

export const metadata: Metadata = {
  title: "뜨개러투게더 — 한다영 포트폴리오",
  description:
    "뜨개 커뮤니티를 위한 서비스 기획·디자인 프로젝트. Discover부터 Solution까지 더블 다이아몬드 과정으로 정리한 케이스 스터디입니다.",
};

export default function TteugaeTogetherPage() {
  if (!work) notFound();
  return <ProjectStudy work={work} />;
}
