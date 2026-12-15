import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectStudy } from "@/components/ProjectStudy";
import { getWork } from "@/data/works";

const work = getWork("amhobox");

export const metadata: Metadata = {
  title: "AMHOBOX — 한다영 포트폴리오",
  description:
    "데이터 자산 통합 관리 앱 AMHOBOX. 정리, 보안, 상속까지 이어지는 케이스 스터디입니다.",
};

export default function AmhoboxPage() {
  if (!work) notFound();
  return <ProjectStudy work={work} />;
}
