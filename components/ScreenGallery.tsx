"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { screens } from "@/lib/site";
import Icon from "@/components/Icon";
export default function ScreenGallery() {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const current = screens[active];
  function openImage() { if (dialog.current && !dialog.current.open) dialog.current.showModal(); }
  function closeImage() { dialog.current?.close(); trigger.current?.focus(); }
  function selectTab(index: number) { setActive(index); document.getElementById(`screen-tab-${index}`)?.focus(); }
  return <div className="screen-gallery">
    <div className="screen-tabs" role="tablist" aria-label="실제 회사앱 화면 선택">
      {screens.map((screen, index) => <button key={screen.id} id={`screen-tab-${index}`} type="button" role="tab" tabIndex={active === index ? 0 : -1} aria-selected={active === index} aria-controls="screen-panel" onClick={() => setActive(index)} onKeyDown={(event) => {
        const next = event.key === "ArrowRight" ? (index + 1) % screens.length : event.key === "ArrowLeft" ? (index - 1 + screens.length) % screens.length : event.key === "Home" ? 0 : event.key === "End" ? screens.length - 1 : null;
        if (next !== null) { event.preventDefault(); selectTab(next); }
      }} data-landing-action="screen_select" data-placement={screen.id}>{screen.label}</button>)}
    </div>
    <div className="screen-stage" role="tabpanel" id="screen-panel" aria-labelledby={`screen-tab-${active}`} tabIndex={0}>
      <div className="screen-story"><span className="eyebrow">화면 {String(active + 1).padStart(2, "0")} / 06</span><h3>{current.title}</h3><p>{current.description}</p><ul className="check-list">{current.points.map((point) => <li key={point}><Icon name="check"/>{point}</li>)}</ul><span className="plan-caption">{current.plan}</span><button ref={trigger} type="button" className="text-button" onClick={openImage} data-landing-action="screen_expand" data-placement={current.id}><Icon name="zoom"/>화면 크게 보기</button></div>
      <div className="screen-display"><div className="screen-display-label"><span className="dot blue"/>DELIVO 회사앱</div><button className="screen-image-button" type="button" aria-label={`${current.label} 원본 화면 크게 보기`} onClick={openImage}><Image key={current.src} src={current.src} alt={`실제 DELIVO 회사앱 ${current.label} 화면. 테스트 계정 예시.`} width={620} height={1198} sizes="(max-width: 600px) 240px, 272px" className="actual-screen"/></button></div>
    </div>
    <p className="screen-footnote">제공된 실제 회사앱 화면입니다. 화면 속 회사명·수치는 테스트 계정 예시이며, 이용 가능한 기능은 플랜에 따라 다릅니다.</p>
    <dialog ref={dialog} className="image-dialog" aria-labelledby="screen-dialog-title" onClick={(event) => { if (event.target === event.currentTarget) closeImage(); }} onClose={() => trigger.current?.focus()}>
      <div className="dialog-head"><div><b id="screen-dialog-title">{current.label}</b><span>실제 회사앱 · 테스트 계정</span></div><button type="button" className="icon-button" onClick={closeImage} aria-label="확대 화면 닫기"><Icon name="close"/></button></div>
      <div className="dialog-image"><Image src={current.src} alt={`DELIVO ${current.label} 원본 화면`} width={620} height={1198} sizes="(max-width: 640px) 90vw, 520px" unoptimized/></div>
    </dialog>
  </div>;
}
