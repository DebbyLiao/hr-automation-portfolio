import React from "react";
import { Container } from "react-bootstrap";
import IconifyIcon from "../icon";

export default function Contact() {
  const data = [
    {
      id: 1,
      label: "聯絡信箱",
      value: "shinyu820@gmail.com",
      icon: "material-symbols-light:mail-outline",
    },
    {
      id: 2,
      label: "聯絡電話",
      value: "0976-737-031",
      icon: "circum:mobile-1",
    },
    {
      id: 3,
      label: "地址",
      value: "桃園市平鎮區",
      icon: "material-symbols-light:location-on-outline-rounded",
    },
  ];

  return (
    <section className="contact_section" id="contact">
      <Container>
        <div className="contact_inner">
          <div className="contact_aside">
            <div className="page_title">
              <div className="marker" />
              <div className="title">CONTACT</div>
            </div>
          </div>
          <ul className="contact_list">
            {data.map((item) => (
              <li key={item.id} className="contact_item">
                <span className="icon_box" aria-hidden>
                  <IconifyIcon icon={item.icon} />
                </span>
                <div className="content">
                  <div className="label">{item.label}</div>
                  <div className="value">{item.value}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
