"use client";
import { useState } from "react";
import Icon from "@/components/Icon";
const message = "Delivo 도입을 상담하고 싶습니다.\n택배사 / 업체명: \n운영 중인 기사 수: \n현재 관리 방식: \n궁금한 업무: ";
export default function InquiryTemplate() {
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(message); setCopied(true); setFallback(false); }
    catch { setCopied(false); setFallback(true); }
  }
  return <div className="inquiry-template"><button type="button" className="template-button" onClick={copy} data-landing-action="inquiry_template" data-placement="consultation"><Icon name="copy"/>{copied ? "복사 완료 · 카카오 채팅에 붙여넣으세요" : "상담 메시지 예시 복사"}</button><span role="status" className="sr-only">{copied ? "상담 메시지를 복사했습니다." : fallback ? "복사할 수 없어 메시지 예시를 표시했습니다." : ""}</span>{fallback && <div className="copy-fallback"><p>아래 내용을 선택해서 복사한 뒤 카카오 채팅에 붙여넣어 주세요.</p><textarea aria-label="상담 메시지 예시" readOnly value={message} onFocus={event => event.currentTarget.select()} rows={5}/></div>}</div>;
}
