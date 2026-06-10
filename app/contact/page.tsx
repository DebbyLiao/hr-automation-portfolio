"use client";
import React from "react";
import IconifyIcon from "@/component/icon";
import { Row, Col, Container, Form, Accordion } from "react-bootstrap";
const info = [
  {
    title: "TEL.",
    content: "03-3607799",
    icon: "majesticons:phone-retro-line",
  },
  {
    title: "ADD.",
    content: "桃園市桃園區正光路423之7號2樓",
    icon: "akar-icons:location",
  },
  {
    title: "LINE",
    content: "03-3607799",
    icon: "streamline:send-email",
  },
  {
    title: "EMAIL",
    content: "service@hiii.com.tw",
    icon: "eva:email-outline",
  },
];

export default function Contact() {
  return (
    <Container className="inner_page contact_section">
      <Row></Row>
      <Row className="w-100 mx-auto g-3 mb-4">
        {info.map((item, index) => (
          <Col key={index} lg={3} md={6} xs={6}>
            <div className="contact-item">
              <div className="title">{item.title}</div>
              <div className="content">{item.content}</div>
              <div className="icon">
                <IconifyIcon icon={item.icon} />
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
