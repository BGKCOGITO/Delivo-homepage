import Image from "next/image";
import Header from "@/components/Header";
import AppShowcase from "@/components/AppShowcase";

const COMPANY_WEB = "https://delivo-eight.vercel.app";
const COMPANY_PRICING = `${COMPANY_WEB}/pricing`;
const COMPANY_LOGIN = `${COMPANY_WEB}/auth/login`;
const KAKAO = "http://pf.kakao.com/_zXkBX";
const COMPANY_PLAY = "https://play.google.com/store/apps/details?id=kr.co.bgk.delivo.company";
const DRIVER_PLAY = "https://play.google.com/store/apps/details?id=kr.co.bgk.delivo.driver";

const plans = [
  {
    name: "Basic",
    price: "무료",
    desc: "작은 팀이 DELIVO를 시작하는 기본 플랜",
    items: ["관리자 최대 2명", "직원·기사 최대 50명", "회사 채팅 3개 · 팀 3개", "기사·근무표·노선 기본관리"],
    tone: "basic",
  },
  {
    name: "Premium",
    price: "월 110,000원",
    desc: "운영통계와 정산까지 필요한 성장 기업",
    items: ["관리자 최대 5명", "직원·기사 최대 150명", "회사 채팅 10개 · 팀 10개", "운영통계·정산·공지업무·교육검사", "회사 브랜드·로그·엑셀 다운로드"],
    tone: "premium",
  },
  {
    name: "Premium Gold",
    price: "월 220,000원",
    desc: "인원과 조직 제한 없이 운영하는 대형 기업",
    items: ["관리자 무제한", "직원·기사 무제한", "회사 채팅·팀 무제한", "Premium 전체 기능"],
    tone: "gold",
  },
];

const screenshots = [
  ["/images/company/dashboard.webp", "운영 대시보드"],
  ["/images/company/drivers.webp", "근무표관리"],
  ["/images/company/schedule.webp", "공지/업무센터"],
  ["/images/company/routes.webp", "업무 채팅방"],
  ["/images/company/settlement.webp", "메뉴"],
  ["/images/company/chat.webp", "회사통계"],
];

const startSteps = [
  { no: "01", title: "광고", desc: "광고에서 DELIVO를 확인하고 공식 홈페이지로 이동합니다." },
  { no: "02", title: "DELIVO 홈페이지", desc: "기능·요금·앱 구성과 출시 현황을 먼저 살펴봅니다." },
  { no: "03", title: "회사웹", desc: "업무를 시작할 회사 전용 웹으로 이동합니다." },
  { no: "04", title: "회사 무료가입", desc: "회사웹에서 대표 계정을 무료로 만듭니다." },
  { no: "05", title: "회사 등록", desc: "업체 정보와 운영에 필요한 기본정보를 등록합니다." },
  { no: "06", title: "기사 초대", desc: "초대코드 또는 안내를 전달해 소속 기사를 연결합니다." },
  { no: "07", title: "기사앱 설치", desc: "기사가 Google Play에서 기사앱을 설치하고 회사와 연결합니다." },
];

export default function Home() {
  return (
    <main id="top">
      <Header />

      <section className="hero">
        <div className="hero-grid" />
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="kicker">DELIVO · DELIVERY OPERATIONS PLATFORM</p>
            <h1>
              택배회사의 운영을
              <br />
              <span>하나의 흐름으로.</span>
            </h1>
            <p>
              회사와 기사, 근무와 휴무, 노선과 수량, 정산과 소통을 따로 관리하지 않도록 DELIVO가 웹과 앱으로 연결합니다.
            </p>
            <div className="hero-actions">
              <a className="button primary" href={COMPANY_WEB} target="_blank" rel="noreferrer">
                회사웹에서 무료 시작
              </a>
              <a className="button ghost" href="#start">
                시작 순서 보기
              </a>
            </div>
            <div className="hero-proof">
              <div>
                <b>현장 경험</b>
                <span>택배기사·관리자 경험 기반</span>
              </div>
              <div>
                <b>정식 출시</b>
                <span>회사앱·기사앱 Google Play 제공</span>
              </div>
              <div>
                <b>웹부터 시작</b>
                <span>회사 가입 후 기사를 초대하는 구조</span>
              </div>
            </div>
          </div>

          <div className="hero-preview">
            <div className="dashboard-preview">
              <div className="preview-side">
                <b>D</b>
                <span>대시보드</span>
                <span>기사관리</span>
                <span>근무표</span>
                <span>노선</span>
                <span>정산</span>
              </div>
              <div className="preview-main">
                <div className="preview-title">
                  <div>
                    <small>DELIVO COMPANY</small>
                    <h3>운영 대시보드</h3>
                  </div>
                  <i>Premium</i>
                </div>
                <div className="preview-stats">
                  <article>
                    <small>재직 기사</small>
                    <b>11</b>
                  </article>
                  <article>
                    <small>오늘 휴무</small>
                    <b>2</b>
                  </article>
                  <article>
                    <small>확인 필요</small>
                    <b>3</b>
                  </article>
                </div>
                <div className="preview-chart">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className="preview-rows">
                  <div>
                    <b>근무표 변경</b>
                    <span>2건 승인 대기</span>
                  </div>
                  <div>
                    <b>회사 공지</b>
                    <span>기사 9명 확인</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="driver-phone">
              <div className="phone-head">
                <span>D</span>
                <b>DELIVO 기사</b>
              </div>
              <small>8월 수입</small>
              <strong>4,286,000원</strong>
              <div className="phone-count">
                <span>
                  배송<b>186</b>
                </span>
                <span>
                  회수<b>4</b>
                </span>
              </div>
              <div className="phone-menu">
                <i>달력</i>
                <i>공지</i>
                <i>채팅</i>
                <i>내정보</i>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="proof-bar">
        <div className="shell proof-grid">
          <article>
            <span>01</span>
            <b>회사와 기사 분리</b>
            <p>역할별로 필요한 메뉴만 제공합니다.</p>
          </article>
          <article>
            <span>02</span>
            <b>업무 데이터 연결</b>
            <p>근무·노선·수량·정산이 이어집니다.</p>
          </article>
          <article>
            <span>03</span>
            <b>앱 알림·채팅</b>
            <p>업무 변경을 놓치지 않도록 전달합니다.</p>
          </article>
          <article>
            <span>04</span>
            <b>회사웹 무료 시작</b>
            <p>회사 가입 후 기사앱을 연결합니다.</p>
          </article>
        </div>
      </section>

      <section id="about" className="section shell">
        <div className="intro split">
          <div>
            <p className="kicker dark">WHY DELIVO</p>
            <h2>
              엑셀, 단톡방, 개인 장부에
              <br />
              나뉜 운영을 한곳으로.
            </h2>
          </div>
          <p>
            택배회사의 운영은 기사 수만 늘어도 근무표, 휴무, 노선, 수량, 정산과 공지가 복잡해집니다. DELIVO는 현장에서 실제로 반복되는 업무를 기준으로 설계했습니다.
          </p>
        </div>
        <div className="problem-grid">
          <article>
            <span>BEFORE</span>
            <h3>정보가 여러 곳에 흩어집니다.</h3>
            <ul>
              <li>엑셀 근무표와 개인 메신저</li>
              <li>기사별 수량·단가 수기 계산</li>
              <li>공지 확인 여부 파악 어려움</li>
            </ul>
          </article>
          <article>
            <span>AFTER</span>
            <h3>하나의 운영 흐름으로 연결됩니다.</h3>
            <ul>
              <li>회사 Web·App에서 전체 운영 확인</li>
              <li>기사 App에서 일정·수량·수입 관리</li>
              <li>정산·공지·채팅·알림 통합</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="start" className="section start-section">
        <div className="shell">
          <div className="intro centered">
            <p className="kicker dark">GET STARTED</p>
            <h2>
              광고에서 회사 가입,
              <br />
              기사 연결까지 순서대로.
            </h2>
            <p>처음 방문한 회사가 홈페이지에서 서비스를 이해한 뒤 회사웹에서 무료로 시작하고, 마지막에 기사를 초대하도록 구성했습니다.</p>
          </div>
          <div className="start-grid">
            {startSteps.map((step) => (
              <article key={step.no}>
                <span>{step.no}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
          <div className="start-actions">
            <a className="button primary" href={COMPANY_WEB} target="_blank" rel="noreferrer">
              회사웹에서 무료 시작
            </a>
            <a className="button app-company-button" href={COMPANY_PLAY} target="_blank" rel="noreferrer">
              회사앱 설치
            </a>
            <a className="button app-driver-button" href={DRIVER_PLAY} target="_blank" rel="noreferrer">
              기사앱 설치
            </a>
            <a className="button start-secondary" href={COMPANY_PRICING} target="_blank" rel="noreferrer">
              요금제 확인
            </a>
          </div>
        </div>
      </section>

      <section id="ecosystem" className="section ecosystem">
        <div className="shell">
          <div className="intro centered">
            <p className="kicker dark">DELIVO ECOSYSTEM</p>
            <h2>
              한 개의 앱에 모두 넣지 않고,
              <br />
              사용 목적에 맞게 네 가지로 나눴습니다.
            </h2>
            <p>회사 운영, 기사 업무, 용차 배차, 구인구직을 목적에 맞는 별도 서비스로 구성합니다.</p>
          </div>
          <AppShowcase />
        </div>
      </section>

      <section id="features" className="section shell">
        <div className="intro split">
          <div>
            <p className="kicker dark">CORE OPERATIONS</p>
            <h2>
              회사와 기사가 매일 사용하는
              <br />
              핵심 업무부터 정리합니다.
            </h2>
          </div>
          <p>과하게 복잡한 기능보다 한눈에 확인하고 바로 처리할 수 있는 운영 흐름을 우선했습니다.</p>
        </div>
        <div className="feature-grid">
          {[
            ["기사·권한", "대표·관리자·고정기사·백업기사 역할과 접근범위"],
            ["근무표·휴무", "주간 일정, 추가휴무 신청과 승인"],
            ["노선·백업", "고정노선과 백업기사 배정"],
            ["배송·회수 수량", "기사 입력 수량과 개인 단가 기반 수입"],
            ["운영통계·정산", "월별 현황과 회사 정산업무"],
            ["공지·업무", "확인 여부와 업무 체크"],
            ["회사 채팅", "회사·팀 단위 업무 소통"],
            ["교육·검사", "회사에서 필요한 교육과 검사 상태 관리"],
          ].map(([title, description], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section screen-section">
        <div className="shell">
          <div className="intro centered">
            <p className="kicker dark">ACTUAL COMPANY APP</p>
            <h2>
              실제 회사앱 화면으로
              <br />
              운영 구조를 확인하세요.
            </h2>
            <p>Google Play에 정식 출시된 DELIVO 회사앱의 실제 화면입니다.</p>
          </div>
          <div className="screen-grid">
            {screenshots.map(([src, title]) => (
              <figure key={src}>
                <div>
                  <Image src={src} alt={title} fill sizes="(max-width:700px) 70vw, 280px" className="cover-top" />
                </div>
                <figcaption>{title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="section pricing-section">
        <div className="shell">
          <div className="intro centered">
            <p className="kicker dark">SUBSCRIPTION</p>
            <h2>
              회사 규모에 맞춰
              <br />
              필요한 범위만 선택하세요.
            </h2>
            <p>표시 금액은 부가가치세 포함입니다.</p>
          </div>
          <div className="plan-grid">
            {plans.map((plan) => (
              <article className={plan.tone} key={plan.name}>
                <span>{plan.name}</span>
                <h3>{plan.price}</h3>
                <p>{plan.desc}</p>
                <ul>
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a href={COMPANY_PRICING} target="_blank" rel="noreferrer">
                  회사웹에서 자세히 보기 →
                </a>
              </article>
            ))}
          </div>
          <p className="pricing-note">Premium·Premium Gold 결제수단과 구독 시작 방법은 서비스 내 최신 안내를 기준으로 적용됩니다.</p>
        </div>
      </section>

      <section id="status" className="section status-section">
        <div className="shell status-grid">
          <div>
            <p className="kicker">RELEASE STATUS</p>
            <h2>
              회사앱과 기사앱은 출시,
              <br />
              다음 서비스는 준비 중입니다.
            </h2>
            <p>회사앱과 기사앱은 Google Play에 정식 출시되었으며, Delivo jobs는 출시를 준비하고 있습니다.</p>
          </div>
          <div className="status-list">
            <article>
              <b>회사앱</b>
              <span className="live">출시</span>
              <p>기사·근무·노선·정산·운영관리 · <a href={COMPANY_PLAY} target="_blank" rel="noreferrer">설치 →</a></p>
            </article>
            <article>
              <b>기사앱</b>
              <span className="live">출시</span>
              <p>달력·수량·수입·공지·회사채팅 · <a href={DRIVER_PLAY} target="_blank" rel="noreferrer">설치 →</a><small>회사 초대 후 사용</small></p>
            </article>
            <article>
              <b>용차앱</b>
              <span className="planned">출시 예정</span>
              <p>요청·신청·배차·수량·정산</p>
            </article>
            <article>
              <b>Delivo jobs</b>
              <span className="preparing">출시 준비</span>
              <p>구인공고·지원자·기사찾기·회사요청</p>
            </article>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="shell cta-grid">
          <div>
            <p>DELIVO FOR DELIVERY COMPANIES</p>
            <h2>
              홈페이지에서 확인하고,
              <br />
              회사웹에서 무료로 시작하세요.
            </h2>
            <span>회사 등록 후 기사를 초대하면 기사앱과 업무가 연결됩니다.</span>
          </div>
          <div>
            <a className="button primary" href={COMPANY_WEB} target="_blank" rel="noreferrer">
              회사웹 무료 시작
            </a>
            <a className="button white" href={COMPANY_PLAY} target="_blank" rel="noreferrer">
              회사앱 설치
            </a>
            <a className="button driver-store" href={DRIVER_PLAY} target="_blank" rel="noreferrer">
              기사앱 설치
            </a>
            <a className="button outline" href={COMPANY_LOGIN} target="_blank" rel="noreferrer">
              회사 로그인
            </a>
            <a className="button outline" href={COMPANY_PRICING} target="_blank" rel="noreferrer">
              요금제 확인
            </a>
            <a className="cta-support" href={KAKAO} target="_blank" rel="noreferrer">
              Premium 체험·도입 문의는 카카오톡 고객센터 →
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="shell footer-grid">
          <div className="footer-logo">
            <Image src="/images/delivo-logo.png" alt="DELIVO" fill className="contain" />
          </div>
          <div>
            <b>BGK(비지케이)</b>
            <span>대표 장수빈 · 사업자등록번호 692-75-00296</span>
            <span>경기도 화성시 동탄구 동탄중심상가2길 26-21, 603-S206호(반송동, 로드프라자)</span>
            <span>010-3015-2717 · bgkcogito@naver.com</span>
          </div>
          <nav>
            <a href={`${COMPANY_WEB}/privacy`} target="_blank" rel="noreferrer">
              개인정보처리방침
            </a>
            <a href={`${COMPANY_WEB}/terms`} target="_blank" rel="noreferrer">
              이용약관
            </a>
            <a href={`${COMPANY_WEB}/account-deletion`} target="_blank" rel="noreferrer">
              계정 삭제
            </a>
            <a href="https://bgkcogito.co.kr" target="_blank" rel="noreferrer">
              BGK
            </a>
          </nav>
          <p>© {new Date().getFullYear()} BGK. DELIVO.</p>
        </div>
      </footer>
    </main>
  );
}
