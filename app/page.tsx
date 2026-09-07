import Image from "next/image";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import ActionLink from "@/components/ActionLink";
import ScreenGallery from "@/components/ScreenGallery";
import InquiryTemplate from "@/components/InquiryTemplate";
import LandingEvents from "@/components/LandingEvents";
import { SITE } from "@/lib/site";

const faqs = [
  { question: "무료로 어디까지 사용할 수 있나요?", answer: "Basic에서는 관리자 최대 2명, 직원·기사 최대 50명, 회사 채팅 3개·팀 3개를 기준으로 기사·근무표·노선 기본관리를 사용할 수 있습니다. 운영통계·정산·공지업무·교육검사 등 고급 기능은 Premium 이상에서 제공합니다. 자세한 범위는 회사웹의 요금 안내를 확인해 주세요." },
  { question: "9월 Premium 14일 체험은 어떻게 시작되나요?", answer: "출시 기념으로 2026년 9월 30일까지 신규 회사 가입 시 Premium 14일 무료 체험이 별도 신청 없이 자동 적용됩니다. 회사 등록과 승인 절차를 완료하면 Premium 기능을 바로 사용할 수 있고, 체험 종료 후 계속 이용하려는 경우에만 유료 플랜을 선택하면 됩니다." },
  { question: "회사앱부터 설치해야 하나요?", answer: "아니요. 홈페이지의 ‘회사 가입·체험 시작’에서 회사웹 가입 화면으로 바로 이동할 수 있습니다. 회사웹에서 가입과 회사 등록을 진행하고, 휴대폰에서 업무를 관리할 때 회사앱을 설치하면 됩니다. 기사와 업무를 연결하려면 회사 초대 후 기사앱을 이용해 주세요." },
  { question: "회사 등록에는 무엇이 필요한가요?", answer: "대표자 이름·이메일·비밀번호로 회사 대표 계정을 만든 뒤 바로 회사 등록을 진행합니다. 회사 정보와 사업자등록증 확인·승인이 필요합니다. 별도 이메일 인증 단계는 없으며, 등록이나 승인 과정이 막히면 카카오 고객센터로 문의해 주세요." },
  { question: "처음 세팅이 어려우면 도움을 받을 수 있나요?", answer: "네. 회사 등록 이후 기사 초대, 노선과 근무표 등 초기 설정을 시작할 수 있도록 도와드립니다. 현재 사용 중인 엑셀·시트·카카오톡 업무 방식을 알려주시면 필요한 업무부터 적용할 수 있도록 안내합니다." },
  { question: "지금 쓰는 엑셀이나 카톡을 모두 바꿔야 하나요?", answer: "처음부터 모든 업무를 옮기기보다 근무표나 노선처럼 필요한 업무부터 적용 범위를 정해 보세요. 기존 자료를 어떤 방식으로 옮기고 병행할지는 자료 형식과 현재 운영 방식에 따라 확인이 필요합니다. 초기 세팅 지원 시 현재 사용하는 방식을 알려주시면 시작 방법을 함께 살펴봅니다." },
];

export default function Home() {
  return <>
    <a className="skip-link" href="#main">본문으로 바로가기</a>
    <div id="top"/>
    <Header/>
    <main id="main">
      <section className="hero">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="audience-label"><span className="dot blue"/>택배 대리점 대표·관리자 전용</p>
            <div className="launch-promo" aria-label="출시 기념 9월 Premium 체험 안내"><span>출시 기념 · 9월 한정</span><strong>가입 시 Premium 14일 무료 체험</strong><small>별도 체험 신청 없이 자동 적용</small></div>
            <h1>노선표 고치고,<br/>다시 공유하는 일.<br/><span>이제 한곳에서.</span></h1>
            <p className="hero-description">기사·근무표·노선을 회사웹과 앱에서 관리하고,<br className="desktop-break"/> 변경된 업무를 기사앱으로 연결하세요.</p>
            <div className="free-summary"><span>Premium 14일 체험</span><p>초기 세팅 무료 지원 · Basic 무료 플랜도 제공</p></div>
            <div className="hero-actions"><ActionLink kind="signup" placement="hero" className="button primary">가입하고 14일 체험 시작</ActionLink><ActionLink kind="kakao" placement="hero" className="button secondary">초기 세팅 문의</ActionLink></div>
            <p className="hero-help">2026년 9월 30일까지 신규 회사 가입 대상입니다.<br className="mobile-break"/> 회사 등록·승인 완료 후 Premium 기능을 바로 사용할 수 있습니다.</p>
            <a className="screen-jump" href="#screens"><Icon name="down"/>가입 없이 실제 화면 먼저 보기</a>
          </div>
          <div className="hero-visual">
            <div className="visual-topline"><span>COMPANY <span aria-hidden="true">→</span> DRIVER</span><span className="visual-tag">연결되는 업무</span></div>
            <div className="visual-layout">
              <div className="workflow-mini"><h2>회사에서 관리하고,<br/>기사앱으로 전달.</h2><div className="mini-step"><span className="mini-icon"><Icon name="route"/></span><div><small>회사웹 · 회사앱</small><b>노선·근무표 수정</b></div></div><div className="mini-connector" aria-hidden="true"/><div className="mini-step"><span className="mini-icon"><Icon name="check"/></span><div><small>변경내용 확인</small><b>저장</b></div></div><div className="mini-connector" aria-hidden="true"/><div className="mini-step driver"><span className="mini-icon"><Icon name="bell"/></span><div><small>기사앱</small><b>반영·알림</b></div></div><p>수정부터 전달까지<br/>흐름이 끊기지 않도록.</p></div>
              <figure className="hero-phone"><div className="phone-label"><span className="dot blue"/>실제 회사앱</div><Image src="/images/company/dashboard.webp" alt="DELIVO 회사앱 운영 현황. 테스트 계정의 실제 화면입니다." width={620} height={1198} sizes="(max-width: 600px) 182px, (max-width: 1050px) 238px, 242px" className="hero-screen" preload/><figcaption>테스트 계정 화면 예시</figcaption></figure>
            </div>
          </div>
        </div>
        <div className="shell hero-trust"><div><Icon name="users"/><span>택배기사·관리자 <b>현장 경험 기반</b></span></div><div><Icon name="monitor"/><span><b>회사웹·앱</b>과 기사앱 연결</span></div><div><Icon name="mobile"/><span>회사앱·기사앱 <b>Google Play 출시</b></span></div></div>
      </section>

      <section id="about" className="section shell">
        <span id="features" className="anchor-alias"/>
        <div className="section-heading split"><div><p className="eyebrow">하던 업무는 그대로, 전달은 더 간단하게</p><h2>다시 옮기고, 다시 보내는<br/>반복을 줄이세요.</h2></div><p>여러 곳에 흩어진 운영 업무를<br/>회사와 기사가 함께 확인하는 흐름으로.</p></div>
        <div className="workflow-grid">
          <article className="workflow-card"><div className="workflow-head"><div className="feature-icon"><Icon name="route"/></div><span className="pill basic">노선 기본관리 · Basic</span></div><h3>노선을 바꿀 때마다<br/>다시 공유하고 있다면.</h3><div className="before-flow"><small>기존 방식</small><p>노선 변경 <span>→</span> 엑셀·시트 수정<br/>카톡·메신저로 기사에게 다시 전달</p></div><div className="after-flow"><small>DELIVO에서는</small><p>회사에서 노선 수정 <span>→</span> 저장<br/><strong>기사앱에 반영·알림</strong></p></div></article>
          <article className="workflow-card"><div className="workflow-head"><div className="feature-icon"><Icon name="send"/></div><span className="pill premium">정산관리 · Premium</span></div><h3>기사별 정산자료를<br/>하나씩 보내고 있다면.</h3><div className="before-flow"><small>기존 방식</small><p>기사별 정산자료 정리<br/>메일·메신저로 각각 발송</p></div><div className="after-flow"><small>DELIVO에서는</small><p>기사별 자료 업로드 <span>→</span> 발송<br/><strong>정산자료 관리와 전달을 한곳에서</strong></p></div></article>
        </div>
        <p className="section-caption">노선·근무표 기본관리는 Basic, 정산 등 고급 기능은 Premium에서 이용합니다. 앱 알림은 기기의 알림 허용과 연결 상태에 따라 달라질 수 있습니다.</p>
      </section>

      <section id="screens" className="section soft-section"><div className="shell"><div className="section-heading"><p className="eyebrow">가입 전에 확인하세요</p><h2>설명보다, 실제 화면으로.</h2><p>우리 대리점 업무에 맞는지 먼저 살펴보세요.<br/>화면을 선택하면 크게 확인할 수 있습니다.</p></div><ScreenGallery/><div className="inline-cta"><p>지금 쓰는 방식과 맞을지 궁금하신가요?</p><ActionLink kind="kakao" placement="screens" className="button secondary small">초기 세팅 상담</ActionLink></div></div></section>

      <section id="pricing" className="section shell"><div className="section-heading split"><div><p className="eyebrow">출시 기념 · 9월 한정</p><h2>Premium을 14일 먼저.<br/>그다음 필요한 플랜으로.</h2></div><p>9월 신규 가입 회사는 Premium 14일 체험이 자동 적용됩니다.<br/>체험 종료 후 Basic 또는 유료 플랜 중 필요한 범위를 선택할 수 있습니다.</p></div>
        <div className="pricing-promo"><div><span>2026.09 EVENT</span><strong>가입 시 Premium 14일 무료 체험</strong><p>별도 신청 없이 자동 적용 · 초기 세팅 지원</p></div><ActionLink kind="signup" placement="pricing_promo" className="button primary">9월 체험 시작하기</ActionLink></div>
        <div className="pricing-grid">
          <article className="plan-card free-plan"><div className="plan-top"><span>Basic</span><b>무료로 시작</b></div><h3>0<span>원</span></h3><p>기사·근무표·노선 기본관리부터.</p><ul className="check-list"><li><Icon name="check"/>관리자 최대 2명</li><li><Icon name="check"/>직원·기사 최대 50명</li><li><Icon name="check"/>회사 채팅 3개 · 팀 3개</li><li><Icon name="check"/>기사·근무표·노선 기본관리</li></ul><div className="plan-bottom"><ActionLink kind="signup" placement="pricing_basic" className="button primary">Basic 무료가입</ActionLink><small>정산·운영통계 등 고급 기능은 제외됩니다.</small></div></article>
          <article className="plan-card premium-plan"><div className="plan-top"><span>Premium</span><b className="promo-badge">9월 가입 시 14일 무료</b></div><h3>110,000<span>원 / 월</span></h3><p>정산과 운영통계가 필요한 대리점에.</p><ul className="check-list"><li><Icon name="check"/>관리자 최대 5명 · 직원·기사 최대 150명</li><li><Icon name="check"/>회사 채팅 10개 · 팀 10개</li><li><Icon name="check"/>운영통계·정산·공지업무·교육검사</li><li><Icon name="check"/>회사 브랜드·로그·엑셀 다운로드</li></ul><div className="plan-bottom"><ActionLink kind="signup" placement="pricing_premium" className="button primary">가입하고 Premium 체험</ActionLink><small>2026년 9월 30일까지 신규 가입 대상 · 별도 체험 신청 없음</small></div></article>
          <article className="plan-card"><div className="plan-top"><span>Premium Gold</span><b className="subtle">조직 규모 확장</b></div><h3>220,000<span>원 / 월</span></h3><p>인원과 조직 규모가 큰 회사에.</p><ul className="check-list"><li><Icon name="check"/>관리자·직원·기사 무제한</li><li><Icon name="check"/>회사 채팅·팀 무제한</li><li><Icon name="check"/>Premium 전체 기능</li></ul><div className="plan-bottom"><ActionLink kind="kakao" placement="pricing_gold" className="button secondary">도입 범위 상담</ActionLink><small>회사에 필요한 운영 범위를 함께 확인합니다.</small></div></article>
        </div><div className="pricing-footer"><span>결제수단과 구독 시작 방법은 회사웹의 최신 안내를 확인해 주세요.</span><a href={SITE.pricing}>요금제 상세보기 <Icon name="arrow"/></a></div>
      </section>

      <section id="start" className="section start-section"><div className="shell"><div className="section-heading"><p className="eyebrow">초기 세팅도 함께</p><h2>가입하고, 바로 시작할 수 있게.</h2><p>처음 사용하는 회사도 회사 등록부터 기사 연결까지 순서대로 시작할 수 있습니다.</p></div><ol className="start-steps"><li><span className="step-number">01</span><h3>회사 계정 만들기</h3><p>대표자 이름·이메일·비밀번호로 가입합니다.<br/>별도 이메일 인증 없이 다음 단계로 이동합니다.</p></li><li><span className="step-number">02</span><h3>회사 등록·승인</h3><p>회사 정보와 사업자등록증을 제출하고<br/>확인·승인을 받습니다.</p></li><li><span className="step-number">03</span><h3>Premium 체험·초기 세팅</h3><p>9월 신규 가입은 Premium 14일 체험이 자동 적용됩니다.<br/>기사 초대·노선·근무표 초기 설정도 도와드립니다.</p></li></ol><div className="start-support"><Icon name="chat"/><p>회사 등록이나 초기 설정이 막히면 <ActionLink kind="kakao" placement="onboarding_help" showIcon={false}>카카오 고객센터에 문의하세요.</ActionLink><br/><span>현재 사용하는 엑셀·시트 업무 방식을 알려주시면 필요한 기능부터 안내합니다.</span></p></div></div></section>

      <section id="contact" className="section shell"><div className="consultation"><div className="consultation-copy"><p className="eyebrow">초기 세팅 무료 지원</p><h2>처음 설정이 부담이라면,<br/>같이 시작하세요.</h2><p>회사 등록 이후 기사 초대, 노선·근무표 설정 등<br/>처음 시작에 필요한 순서를 안내해드립니다.</p><div className="consultation-tags"><span>9월 Premium 14일 체험</span><span>초기 세팅 지원</span><span>가입 전 상담 가능</span></div></div><div className="consultation-actions"><ActionLink kind="kakao" placement="consultation" className="button kakao-solid">카카오로 초기 세팅 문의</ActionLink><ActionLink kind="phone" placement="consultation" className="button white-outline">전화 {SITE.phone}</ActionLink><InquiryTemplate/><p className="consultation-note">문의만으로 회사 가입이나 유료 구독이 진행되지 않습니다.</p></div></div></section>

      <section id="ecosystem" className="section apps-section shell"><div className="section-heading split"><div><p className="eyebrow">필요할 때 앱으로도</p><h2>회사는 회사앱.<br/>기사는 기사앱.</h2></div><p>회사 가입은 웹에서 먼저 진행할 수 있습니다.<br/>회사앱과 기사앱은 Google Play에 출시되어 있습니다.</p></div><div className="app-install-grid"><article className="app-install company"><span className="app-icon"><Icon name="monitor" width={28} height={28}/></span><div><div className="app-title"><h3>DELIVO 회사앱</h3><span>출시</span></div><p>대표·관리자의 근무표·노선·회사 운영</p><ActionLink kind="company_app" placement="apps" className="app-store-link">Google Play에서 회사앱 설치</ActionLink></div></article><article className="app-install driver"><span className="app-icon"><Icon name="mobile" width={28} height={28}/></span><div><div className="app-title"><h3>DELIVO 기사앱</h3><span>출시</span></div><p>회사 초대 후 일정·수량·공지·채팅 확인</p><ActionLink kind="driver_app" placement="apps" className="app-store-link">Google Play에서 기사앱 설치</ActionLink></div></article></div><div id="status" className="upcoming"><span>다음 서비스</span><p><i className="dot orange"/>용차앱 <b>출시 예정</b></p><p><i className="dot black"/>Delivo jobs <b>출시 준비</b></p><small>현재 운영관리 서비스와 별도로 준비 중입니다.</small></div></section>

      <section id="faq" className="section faq-section"><div className="shell faq-layout"><div className="section-heading"><p className="eyebrow">시작 전 확인하세요</p><h2>자주 묻는 질문</h2><p>더 궁금한 점은<br/>카카오로 편하게 문의하세요.</p></div><div className="faq-list">{faqs.map(faq => <details key={faq.question}><summary>{faq.question}<Icon name="plus"/></summary><div className="faq-answer"><p>{faq.answer}</p>{(faq.question.includes("세팅") || faq.question.includes("등록")) && <ActionLink kind="kakao" placement="faq_help" className="text-button" showIcon={false}>가입·세팅 도움 요청하기 <Icon name="arrow"/></ActionLink>}</div></details>)}</div></div></section>

      <section className="final-cta shell"><div><p className="eyebrow">2026년 9월 출시 기념</p><h2>가입하면 Premium 14일 체험.</h2><p>처음 세팅은 도와드리고, 체험 후 필요한 플랜을 선택하세요.</p></div><div className="final-actions"><ActionLink kind="signup" placement="final" className="button primary">9월 체험 시작</ActionLink><ActionLink kind="kakao" placement="final" className="button secondary">초기 세팅 문의</ActionLink></div></section>
    </main>
    <footer className="site-footer"><div className="shell"><div className="footer-top"><a className="footer-brand" href="#top"><Image src="/images/delivo-logo.png" alt="DELIVO" width={184} height={71} sizes="140px"/></a><p>회사와 기사의 업무를 연결합니다.</p><a href={SITE.bgk} target="_blank" rel="noopener noreferrer">BGK 회사소개 <Icon name="arrow"/></a></div><div className="footer-bottom"><div><b>비지케이(BGK)</b><p>대표 장수빈 · 사업자등록번호 692-75-00296</p><p>경기도 화성시 동탄구 동탄중심상가2길 26-21, 603-S206호(반송동, 로드프라자)</p><p><a href={SITE.telephone}>{SITE.phone}</a><span aria-hidden="true"> · </span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p><small>© 2026 BGK. DELIVO.</small></div><nav aria-label="서비스·정책"><a href={SITE.login}>회사 로그인</a><a href={`${SITE.companyWeb}/privacy`}>개인정보처리방침</a><a href={`${SITE.companyWeb}/terms`}>이용약관</a><a href={`${SITE.companyWeb}/account-deletion`}>계정 삭제</a></nav></div></div></footer>
    <nav className="mobile-cta" aria-label="빠른 가입 및 상담"><ActionLink kind="signup" placement="mobile_sticky" className="button primary" showIcon={false}>Premium 14일 체험</ActionLink><ActionLink kind="kakao" placement="mobile_sticky" className="button secondary">초기 세팅 문의</ActionLink></nav>
    <LandingEvents/>
  </>;
}
