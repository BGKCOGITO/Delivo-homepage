"use client";

import { useState } from "react";

const COMPANY_PLAY = "https://play.google.com/store/apps/details?id=kr.co.bgk.delivo.company";
const DRIVER_PLAY = "https://play.google.com/store/apps/details?id=kr.co.bgk.delivo.driver";

const apps = {
  company: {
    name: "회사앱",
    label: "COMPANY",
    tone: "blue",
    status: "출시",
    headline: "대표와 관리자가 회사 운영을 한눈에 관리합니다.",
    features: ["기사·관리자 등록과 권한", "근무표·휴무·노선·수량", "운영통계·정산·공지·채팅"],
    menu: ["대시보드", "기사관리", "근무표", "노선", "정산"],
  },
  driver: {
    name: "기사앱",
    label: "DRIVER",
    tone: "green",
    status: "출시",
    headline: "기사는 필요한 업무와 수입 기록을 간단하게 확인합니다.",
    features: ["달력 기반 근무·휴무", "배송·회수 수량과 개인 단가", "회사 공지·채팅·알림"],
    menu: ["달력", "공지방", "회사채팅", "계정정보"],
  },
  yongcha: {
    name: "용차앱",
    label: "YONGCHA",
    tone: "orange",
    status: "출시 예정",
    headline: "회사의 용차 요청과 기사의 신청·배차·정산을 연결합니다.",
    features: ["전국 용차 업무 조회", "신청·회사 승인·업무 진행", "수량×건당단가 정산"],
    menu: ["업무", "내 배차", "정산", "내정보"],
  },
  jobs: {
    name: "Delivo jobs",
    label: "JOBS",
    tone: "black",
    status: "출시 준비",
    headline: "택배회사와 기사의 구인·구직을 모바일에서 연결합니다.",
    features: ["지역별 구인공고", "지원자·기사요청 관리", "기사 프로필과 최근 활동"],
    menu: ["메인", "지역별 구인", "신청·요청", "내정보"],
  },
};

type Key = keyof typeof apps;

export default function AppShowcase() {
  const [active, setActive] = useState<Key>("company");
  const app = apps[active];

  return (
    <div className="app-showcase">
      <div className="app-tabs">
        {(Object.keys(apps) as Key[]).map((key) => (
          <button className={active === key ? "active" : ""} key={key} onClick={() => setActive(key)}>
            <span>{apps[key].label}</span>
            <b>{apps[key].name}</b>
          </button>
        ))}
      </div>

      <div className={`app-detail ${app.tone}`}>
        <div className="app-detail-copy">
          <div className="app-status">
            <span>{app.label}</span>
            <b>{app.status}</b>
          </div>
          <h3>{app.headline}</h3>
          <ul>
            {app.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <p>앱별 대표 색상과 사용 목적을 분리해 필요한 정보만 빠르게 확인할 수 있도록 설계했습니다.</p>
          {active === "company" && (
            <a className="app-play-link" href={COMPANY_PLAY} target="_blank" rel="noreferrer">
              Google Play에서 회사앱 설치 →
            </a>
          )}
          {active === "driver" && (
            <div className="app-play-wrap">
              <a className="app-play-link" href={DRIVER_PLAY} target="_blank" rel="noreferrer">
                Google Play에서 기사앱 설치 →
              </a>
              <small>회사 초대 후 사용 가능합니다.</small>
            </div>
          )}
        </div>

        <div className="app-device">
          <div className="device-top">
            <span>D</span>
            <b>{app.name}</b>
          </div>
          <div className="device-hero">
            <small>오늘의 업무</small>
            <strong>
              {active === "company"
                ? "운영 현황 11명"
                : active === "driver"
                  ? "배송 186 · 회수 4"
                  : active === "yongcha"
                    ? "새 용차 업무 8건"
                    : "신규 구인공고 12건"}
            </strong>
          </div>
          <div className="device-list">
            {app.menu.map((menu, index) => (
              <div key={menu}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{menu}</b>
                <i>→</i>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
