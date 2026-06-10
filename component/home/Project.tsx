import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { projectsData } from "../../data/projects";
import Link from "next/link";

export default function Project() {
  const selectedSlugs = [
    "ai-automation",
    "ceo-fireside-chats",
    "leadership-pipeline",
  ];
  const data = projectsData.filter((p) => selectedSlugs.includes(p.slug));

  return (
    <section className="project_section">
      <Container>
        <div>
          <div className="d-flex justify-content-between align-items-center">
            <div className="page_title">
              <div className="marker" />
              <div className="title">PROJECTS</div>
            </div>
            <Link
              href="/project"
              className="view_more btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-1"
              aria-label="View more projects"
            >
              View more
              <span aria-hidden>→</span>
            </Link>
          </div>
          <Row className="g-4 project_grid">
            {data.map((item) => (
              <Col md={4} key={item.slug}>
                <Link href={`/project/${item.slug}`} className="project_card">
                  <div className="thumb">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="card_body">
                    <h3 className="title">{item.title}</h3>
                    <div className="chips">
                      {item.tags.map((t, idx) => (
                        <span key={idx} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  );
}
