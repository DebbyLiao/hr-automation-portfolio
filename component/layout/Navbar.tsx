"use client";

import React, { useState } from "react";
import Link from "next/link";

const navLinks = [
  { id: 1, label: "工作經歷", href: "/#experience" },
  { id: 2, label: "專案作品", href: "/project" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar" role="navigation" aria-label="Main">
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        Debby Liao
      </Link>
      <button
        type="button"
        className={`menu_toggle${open ? " open" : ""}`}
        aria-controls="main-nav"
        aria-expanded={open}
        aria-label="切換導覽選單"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="bar" />
      </button>
      <ul id="main-nav" className={`nav_list${open ? " open" : ""}`}>
        {navLinks.map((n) => (
          <li key={n.id} className="nav_item">
            <span className="dot" />
            <Link href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
