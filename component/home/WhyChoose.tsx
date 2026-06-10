"use client";
import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";

type Capability = {
  id: string;
  title: string;
  title_en: string;
  bullets: { zh: string; en: string }[];
};

const capabilities: Capability[] = [
  {
    id: "hr-digital",
    title: "兼具傳統 HR 實務與數位轉型思維",
    title_en: "Proven Track Record in HR & Digital Transformation",
    bullets: [
      {
        zh: "具備完整 HR 核心業務經驗，並成功主動導入 AI 與自動化流程優化團隊效率。",
        en: "Combines core HR functional knowledge with an agile, tech-forward mindset to automate workflows.",
      },
      {
        zh: "熟悉集團協作模式，曾主導子公司端的系統需求評估、功能測試與複雜的新舊平台資料對接，成功協助完成系統整體導入。",
        en: "Experienced in group-level collaboration; led subsidiary-side requirements evaluation, feature testing, and complex data mapping to successfully support headquarters in the full system rollout.",
      },
    ],
  },
  {
    id: "data-driven",
    title: "數據說話與成果導向的執行力",
    title_en: "Data-Driven & Result-Oriented Execution",
    bullets: [
      {
        zh: "成功協助公司主導人力提升計畫，核銷通過近百萬政府訓練補助款。",
        en: "Led the government training subsidy project, successfully securing and certifying nearly one million in government funding.",
      },
      {
        zh: "首度推動品質專案學程，培訓專案完成後協助企業省下百萬成本。",
        en: "Launched quality improvement training tracks that successfully eliminated over a million in operational costs.",
      },
    ],
  },
  {
    id: "collaboration",
    title: "善於建立信任與跨部門溝通",
    title_en: "Strong Stakeholder Trust & Cross-Functional Collaboration",
    bullets: [
      {
        zh: "具備豐富的跨部門協調經驗（總務、資訊、採購、行銷等），能精準對焦各方需求並建立信任。",
        en: "Rich experience coordinating with cross-functional teams (GA, IT, Procurement, Marketing) to align requirements and build trust.",
      },
      {
        zh: "擁有製作 60+ 堂線上微課程與上百份行銷 EDM 的多媒體底子，能用多元媒介進行內部溝通。",
        en: "Strong multimedia foundation (produced 60+ micro-courses & 100+ EDMs) to enhance internal marketing and employee communication.",
      },
    ],
  },
];

export default function WhyChoose() {
  const [activeId, setActiveId] = useState<string>(capabilities[0].id);
  const active = capabilities.find((c) => c.id === activeId) ?? capabilities[0];

  return (
    <section className="whychoose_section">
      <Container>
        <div className="page_title">
          <div className="marker" />
          <div className="title">CORE VALUES &amp; HIGHLIGHTS</div>
        </div>

        <Row className="gy-4 align-items-stretch">
          <Col lg={5} md={6} xs={12} className="wc_left">
            <div className="wc_grid">
              {capabilities.map((cap) => {
                const isActive = cap.id === activeId;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    className={`wc_card${isActive ? " active" : ""}`}
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveId(cap.id)}
                    onFocus={() => setActiveId(cap.id)}
                    onClick={() => setActiveId(cap.id)}
                  >
                    <span className="wc_card_title">{cap.title}</span>
                    <span className="wc_card_subtitle">{cap.title_en}</span>
                  </button>
                );
              })}
            </div>
          </Col>
          <Col lg={7} md={6} xs={12} className="wc_right">
            <div className="wc_detail">
              <h3 className="wc_detail_title">{active.title}</h3>
              <p className="wc_detail_subtitle">{active.title_en}</p>
              <ul className="wc_detail_list">
                {active.bullets.map((b, i) => (
                  <li key={i}>
                    <span className="dot" />
                    <span className="text">
                      <span className="text_zh">{b.zh}</span>
                      <span className="text_en">{b.en}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
