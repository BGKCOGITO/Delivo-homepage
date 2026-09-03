"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const COMPANY_WEB = "https://delivo-eight.vercel.app";
const items = [
  ["DELIVO 소개", "#about"],
  ["시작 순서", "#start"],
  ["앱 구성", "#ecosystem"],
  ["핵심 기능", "#features"],
  ["요금제", "#pricing"],
  ["출시 현황", "#status"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 15);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="shell header-inner">
        <a className="brand" href="#top">
          <span>
            <Image src="/images/delivo-logo.png" alt="DELIVO" fill className="contain" priority />
          </span>
        </a>
        <button className="menu" onClick={() => setOpen(!open)} aria-label="메뉴 열기">
          <i />
          <i />
        </button>
        <nav className={open ? "open" : ""}>
          {items.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href={COMPANY_WEB} target="_blank" rel="noreferrer">
            회사웹 무료 시작
          </a>
        </nav>
      </div>
    </header>
  );
}
