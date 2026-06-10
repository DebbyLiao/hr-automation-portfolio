import React from "react";
import { Row, Col, Container } from "react-bootstrap";
import Image from "next/image";

type MilestoneItem = {
  id: number;
  titleCh: string;
  titleEn: string;
  period: string;
  items: string[];
  itemsEn: string[];
  logo?: string;
  company: string;
  companyEn: string;
};

export default function Milestone() {
  const data: MilestoneItem[] = [
    {
      id: 1,
      titleCh: "Senior Training & Development Specialist",
      titleEn: "Senior Training & Development Specialist",
      period: "2020/08 – Present",
      company: "晶睿通訊",
      companyEn: "VIVOTEK",
      logo: "/image/brand_logo/vivotek_logo.png",
      items: [
        "人才發展與訓練：規劃接班人才計畫、全員 IDP、專業職能藍圖。主導年度訓練與主管工作坊，首年訓練時數提升 271%；通過近百萬政府補助核銷。",
        "系統與數位化：作為子公司端專案窗口，主導學習系統的需求調研、功能測試與跨平台歷史資料對接，並負責日常維護與平台推廣。善用 AI 工具及 Vibe coding 撰寫檔案整理工具提升流程效率。",
        "HR Account：負責日常招募、績效改善，並作為用人主管的信任窗口，首度推動 30+ 場 CEO 座談會及敬業度調查。",
      ],
      itemsEn: [
        "Talent Development: Led succession planning, company-wide IDPs, and competency mapping. Elevated average training hours by 271% and secured nearly one million in government training subsidies.",
        "HR Tech & Operations: Acted as subsidiary-side project lead for LMS implementation; led requirements gathering, feature testing, and cross-platform data migration. Utilized AI and vibe coding for workflow automation.",
        "HR Account Role: Managed recruitment and performance alignment. Initiated and executed 30+ CEO chats and engagement surveys.",
      ],
    },
    {
      id: 2,
      titleCh: "HR Multimedia Intern",
      titleEn: "HR Multimedia Intern",
      period: "2019/06 – 2020/07",
      company: "台新國際商業銀行",
      companyEn: "Taishin International Bank",
      logo: "/image/brand_logo/taishin_official.jpg",
      items: [
        "運用 Animaker、威力導演、PS/AI 產出 47 支微課程與 111 份宣傳 EDM。",
        "協助 MA 招募與 360 評估專案。",
      ],
      itemsEn: [
        "Produced 47 micro-courses and 111 promotional EDMs using Animaker, Premiere, Photoshop, and Illustrator.",
        "Supported MA recruitment campaigns and 360-degree evaluation videos.",
      ],
    },
    {
      id: 3,
      titleCh: "HR Intern",
      titleEn: "HR Intern",
      period: "2018/05 – 2019/01",
      company: "台灣大哥大",
      companyEn: "Taiwan Mobile",
      logo: "/image/brand_logo/taiwanmobile_official.png",
      items: [
        "運用 Evercam 製作 20 堂以上線上課程，並操作直播工具辦理跨區域實體/遠端混成課程。",
      ],
      itemsEn: [
        "Produced 20+ e-learning courses using Evercam. Coordinated hybrid and remote training sessions across regional offices using streaming tools.",
      ],
    },
  ];

  return (
    <section className="milestone_section" id="experience">
      <Container>
        <Row className="milestone_row">
          <Col md={3} className="milestone_aside">
            <div className="page_title">
              <div className="marker" />
              <div className="title white">work experience</div>
            </div>
          </Col>
          <Col md={9} className="milestone_content">
            <div className="milestone_list">
              {data.map((block) => (
                <div key={block.id} className="milestone_card">
                  <div className="card_header">
                    <div>
                      <h3 className="title_ch">{block.titleCh}</h3>
                      <p className="title_en">{block.titleEn}</p>
                      <div className="period">{block.period}</div>
                    </div>
                    <div className="company_logo_wrap">
                      {block.logo ? (
                        <Image
                          className="company_logo"
                          src={block.logo}
                          alt={block.company}
                          width={1920}
                          height={400}
                          quality={100}
                          priority
                          style={{ width: "auto", height: "100%" }}
                        />
                      ) : (
                        <div className="company_name">
                          <span className="company_zh">{block.company}</span>
                          <span className="company_en">{block.companyEn}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <ul className="card_list">
                    {block.items.map((it, idx) => (
                      <li key={idx}>
                        <span className="dot" />
                        <span className="text">
                          <span className="text_zh">{it}</span>
                          <span className="text_en">{block.itemsEn[idx]}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
