import React from "react";

export type Project = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  paragraphs: React.ReactNode;
  image: string;
  imageCaption?: string;
};

export const projectsData: Project[] = [
  {
    slug: "ai-automation",
    title: "AI 流程自動化與內部推廣 (Vibe Coding 實踐)",
    date: "2026",
    tags: ["AI Automation", "Vibe Coding", "Workflow Optimization"],
    paragraphs: (
      <>
        <p className="para">
          善用 AI 工具進行 <strong>Vibe Coding</strong>
          ，獨立開發客製化檔案整理工具，大幅簡化團隊行政流程。目前正主導跨部門
          AI 工具應用培訓及年底 AI Innovation Day 競案籌備。
        </p>
        <p className="para">
          Leveraged AI tools for vibe coding to independently develop a custom
          file management tool, significantly streamlining team administrative
          workflows. Currently leading cross-departmental AI training and
          preparing for the upcoming AI Innovation Day.
        </p>
        <img
          src="/image/projects/ai-automation.jpg"
          alt="AI workflow automation illustration"
        />
        <figcaption className="figure_title">
          AI 流程自動化開發實作
        </figcaption>
      </>
    ),
    image: "/image/projects/ai-automation.jpg",
    imageCaption: "AI 流程自動化與內部推廣",
  },
  {
    slug: "ceo-fireside-chats",
    title: "企業文化與員工溝通大會 (30+ Sessions)",
    date: "2023–2025",
    tags: [
      "Employee Relations",
      "Internal Communication",
      "Stakeholder Management",
    ],
    paragraphs: (
      <>
        <p className="para">
          首次為公司規劃並建立 <strong>CEO 座談會與溝通大會</strong>
          機制，成功執行 30+ 場次，有效建立透明的勞資溝通管道，並結合員工敬業度調查推動部門改善計畫。
        </p>
        <p className="para">
          Established the company&apos;s first CEO fireside chat and town hall
          mechanism, successfully executing 30+ sessions. Built a transparent
          communication channel and leveraged employee engagement survey results
          to drive departmental improvement plans.
        </p>
        <img
          src="/image/projects/ceo-sessions.jpg"
          alt="CEO fireside chat illustration"
        />
        <figcaption className="figure_title">
          跨部門線上溝通與協作
        </figcaption>
      </>
    ),
    image: "/image/projects/ceo-sessions.jpg",
    imageCaption: "企業文化與員工溝通大會",
  },
  {
    slug: "leadership-pipeline",
    title: "部級以上儲備主管培育計畫",
    date: "2023–2025",
    tags: [
      "Talent Development",
      "Leadership Pipeline",
      "Succession Planning",
    ],
    paragraphs: (
      <>
        <p className="para">
          首次為公司導入 <strong>高階儲備主管培育計畫</strong>
          。獨立擔任主要規劃者，在主管的指導下，協同團隊夥伴共同執行。專案從核心職能定義出發，協助各部門評估並訂定關鍵人才的個人發展計畫（IDP），成功為組織建立清晰的高階人才梯隊。
        </p>
        <p className="para">
          Initiated and structured the company&apos;s first leadership pipeline
          program for department-head level successors. Acted as the lead planner
          under managerial guidance, collaborating with a team partner to execute.
          Defined core leadership competencies and facilitated cross-departmental
          IDP tracking to strengthen organizational talent readiness.
        </p>
        <img
          src="/image/projects/leadership-pipeline.jpg"
          alt="Leadership pipeline program"
        />
        <figcaption className="figure_title">
          高階儲備主管培育與 IDP 追蹤機制
        </figcaption>
      </>
    ),
    image: "/image/projects/leadership-pipeline.jpg",
    imageCaption: "部級以上儲備主管培育計畫",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((p) => p.slug === slug);
}
