"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Container, Row, Col, Button } from "react-bootstrap";
import { projectsData } from "@/data/projects";

export default function DetailClient() {
  const router = useRouter();
  const params = useParams();
  const idParam = (params?.id ?? "") as string | string[];
  const id = Array.isArray(idParam) ? idParam[0] : idParam;

  const project = projectsData.find((p) => p.slug === id);

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!project) {
    return (
      <main className="detail_page">
        <Container>
          <p>Not Found</p>
        </Container>
      </main>
    );
  }

  return (
    <main className="detail_page">
      <Container>
        <Row className="g-4 d-flex justify-content-center">
          {/* <Col md={3}>
            <aside className="detail_aside">
              <p>Tags:</p>
              {project.tags.map((t, i) => (
                <span key={i} className="chip tag">
                  {t}
                </span>
              ))}
            </aside>
          </Col> */}
          <Col md={9}>
            <div className="mb-3">
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={() => router.back()}
              >
                ← 返回
              </Button>
            </div>
            <article className="detail_article">
              <h1 className="title">{project.title}</h1>
              <div className="meta">
                <span className="dot" /> <p className="date">{project.date}</p>
              </div>

              {project.paragraphs}
            </article>
          </Col>
        </Row>
      </Container>
      {showScrollTop && (
        <Button
          onClick={handleScrollTop}
          aria-label="Back to top"
          className="shadow"
          style={{
            position: "fixed",
            right: "20px",
            bottom: "20px",
            borderRadius: "50%",
            width: "44px",
            height: "44px",
            padding: 0,
            lineHeight: "44px",
            backgroundColor: "#0065A4",
            borderColor: "transparent",
          }}
        >
          ↑
        </Button>
      )}
    </main>
  );
}
