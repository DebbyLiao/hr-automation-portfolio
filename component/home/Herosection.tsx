"use client";
import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";

const avatarImage = "/image/avatar/LINE_ALBUM_2026610_260610_1.jpg";
const titleLines = [
  "I'm a Talent Development Specialist",
  "I'm an HR Tech & Automation Enthusiast",
  "I'm a Project Lead",
];

export default function Herosection() {
  const [displayText, setDisplayText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentLine = titleLines[lineIndex % titleLines.length];

    const typingSpeed = 90;
    const deletingSpeed = 45;
    const endPause = 1100;
    const startPause = 400;

    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex <= currentLine.length) {
      timeoutId = setTimeout(() => {
        setDisplayText(currentLine.slice(0, charIndex));
        setCharIndex((prev) => prev + 1);
        if (charIndex === currentLine.length) {
          setTimeout(() => setIsDeleting(true), endPause);
        }
      }, typingSpeed);
    } else if (isDeleting && charIndex >= 0) {
      timeoutId = setTimeout(() => {
        setDisplayText(currentLine.slice(0, charIndex));
        setCharIndex((prev) => prev - 1);
        if (charIndex === 0) {
          setTimeout(() => {
            setIsDeleting(false);
            setLineIndex((prev) => (prev + 1) % titleLines.length);
            setCharIndex(0);
          }, startPause);
        }
      }, deletingSpeed);
    }

    return () => clearTimeout(timeoutId);
  }, [charIndex, isDeleting, lineIndex]);

  return (
    <section className="hero_section">
      <Container>
        <Row className="align-items-end hero_body">
          <Col md={5}>
            <div className="avatar_box">
              <img src={avatarImage} alt="Debby Liao" />
            </div>
          </Col>
          <Col md={7}>
            <div className="title_block">
              <p>{`Hello, I'm Debby Liao`}</p>
              <p className="typing" aria-live="polite">
                {displayText || "..."}
              </p>
            </div>
          </Col>
        </Row>
        <div className="whoami">TD × HR Tech</div>
      </Container>
    </section>
  );
}
