import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectStudy } from "@/components/ProjectStudy";
import { getWork } from "@/data/works";

const work = getWork("garden-of-oblivion");

export const metadata: Metadata = {
  title: "망각의 정원 — 한다영 포트폴리오",
  description:
    "안식을 위한 이들의 여정, 망각의 정원. 콘셉트, 시놉시스, 캐릭터와 장면을 담은 케이스 스터디입니다.",
};

export default function GardenOfOblivionPage() {
  if (!work) notFound();
  return <ProjectStudy work={work} />;
}
