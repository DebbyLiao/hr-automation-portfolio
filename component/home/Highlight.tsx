import React from "react";
import { Row, Col, Container } from "react-bootstrap";
import IconifyIcon from "../icon";

const highlightData = [
  {
    icon: "mdi:school-outline",
    title_ch: "人才培訓與發展",
    title_en: "Talent Training & Development",
    desc_zh:
      "具備多年人才發展（TD）全模組經驗。從基層的通識培訓、專業職能藍圖到核心的接班人計畫，能依據組織策略設計相應的混成學習方案（Blended Learning），曾創下首年人均訓練時數成長 250+% 的實績。",
    desc_en:
      "Years of full-cycle experience in Talent Development. Designed comprehensive learning programs from core competencies to succession planning. Achieved a 271% increase in average training hours per employee in the first year.",
  },
  {
    icon: "mdi:robot-outline",
    title_ch: "數位學習系統維運與優化",
    title_en: "Digital Learning System & HR Automation",
    desc_zh:
      "熟悉集團協作模式，具備子公司端系統需求評估、功能測試、新舊平台資料對接與員工培訓經驗。同時善用 AI 工具與技術優化日常 HR 流程，具備科技與資料思維。",
    desc_en:
      "Experienced in group-level collaboration, focusing on subsidiary-side requirements evaluation, feature testing, data mapping, and user training. Passionate about leveraging AI and technical tools to optimize routine HR processes.",
  },
  {
    icon: "mdi:handshake-outline",
    title_ch: "用人主管信任的 HR 窗口",
    title_en: "Trusted HR Account & Engagement",
    desc_zh:
      "負責招募、績效與 HR Account。在日常的選用育留、組織調整中，以專業與同理心贏得用人主管的信任，成為其主動諮詢的對象。曾首度推動並執行 30+ 場 CEO 座談會與員工敬業度調查。",
    desc_en:
      "Experienced in recruitment, performance management, and serving as a trusted HR Account. Successfully launched 30+ CEO fireside chats and the company's first employee engagement survey.",
  },
];

export default function Highlight() {
  return (
    <section className="highlight_section">
      <Container>
        <div className="page_title">
          <div className="marker" />
          <div className="title">HIGHLIGHT</div>
        </div>

        <Row className="gy-4">
          {highlightData.map((item, index) => (
            <Col key={index} lg={4} md={6} xs={12}>
              <div className="highlight_card">
                <div className="card_header">
                  <div className="icon_box">
                    <IconifyIcon icon={item.icon} />
                  </div>
                </div>
                <div className="card_meta">
                  <p className="title_ch">{item.title_ch}</p>
                  <p className="title_en">{item.title_en}</p>
                  <p className="desc desc_zh">{item.desc_zh}</p>
                  <p className="desc desc_en">{item.desc_en}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
