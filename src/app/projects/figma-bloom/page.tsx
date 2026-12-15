import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectStudy } from "@/components/ProjectStudy";
import { getWork } from "@/data/works";

const work = getWork("figma-bloom");

export const metadata: Metadata = {
  title: "Figma : 피우고, 그리고, 마무리! — 한다영 포트폴리오",
  description:
    "피그마의 작업 과정을 협업으로 자라는 온실에 빗댄 모션 작업. 스토리보드와 스타일 프레임을 담은 케이스 스터디입니다.",
};

export default function FigmaBloomPage() {
  if (!work) notFound();
  return <ProjectStudy work={work} />;
}
