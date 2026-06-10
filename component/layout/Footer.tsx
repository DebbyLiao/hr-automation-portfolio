import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer" role="contentinfo" aria-label="Footer">
      <div className="footer__inner">
        <span>© {currentYear} Debby Liao. All rights reserved.</span>
      </div>
    </footer>
  );
}
