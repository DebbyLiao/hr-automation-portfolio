"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Container, Row, Col, Pagination } from "react-bootstrap";
import { projectsData } from "@/data/projects";

const PAGE_SIZE = 9;

export default function ProjectListPage() {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(projectsData.length / PAGE_SIZE);

  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    return projectsData.slice(start, end);
  }, [page]);

  return (
    <section className="project_section list_page">
      <Container>
        <div>
          <div className="page_title">
            <div className="marker" />
            <div className="title">PROJECTS</div>
          </div>
          <Row className="g-4 project_grid">
            {pageItems.map((item) => (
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

          {totalPages > 1 && (
            <div className="project_pagination d-flex justify-content-center mt-4">
              <Pagination>
                <Pagination.Prev
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                />
                {Array.from({ length: totalPages }).map((_, i) => {
                  const p = i + 1;
                  return (
                    <Pagination.Item
                      key={p}
                      active={p === page}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </Pagination.Item>
                  );
                })}
                <Pagination.Next
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                />
              </Pagination>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
