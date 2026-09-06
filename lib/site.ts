/** Public URLs only. Authentication and business verification remain in the company app. */
export const SITE = {
  home: "https://delivo.bgkcogito.co.kr",
  companyWeb: "https://delivo-eight.vercel.app",
  signup: "https://delivo-eight.vercel.app/auth/signup",
  login: "https://delivo-eight.vercel.app/auth/login",
  pricing: "https://delivo-eight.vercel.app/pricing",
  // Preserve the Delivo channel from the supplied project (not the WorkCraft channel).
  kakao: "https://pf.kakao.com/_zXkBX",
  companyPlay: "https://play.google.com/store/apps/details?id=kr.co.bgk.delivo.company",
  driverPlay: "https://play.google.com/store/apps/details?id=kr.co.bgk.delivo.driver",
  phone: "010-3015-2717",
  telephone: "tel:01030152717",
  email: "bgkcogito@naver.com",
  bgk: "https://bgkcogito.co.kr",
} as const;

export const screens = [
  { id: "dashboard", label: "운영 현황", src: "/images/company/dashboard.webp", title: "오늘의 운영을 한눈에.", description: "근무·휴무와 수량 현황을 확인하고, 필요한 업무 화면으로 이동합니다.", points: ["오늘의 근무 현황 확인", "업무 화면으로 빠르게 이동"], plan: "화면 내 일부 기능은 Premium" },
  { id: "schedule", label: "근무표", src: "/images/company/drivers.webp", title: "근무표와 백업 배정을 함께.", description: "주간 근무표를 기준으로 고정기사와 백업기사의 일정을 확인합니다.", points: ["주간 일정과 기사 구분", "근무·휴무 확인과 백업 배정"], plan: "근무표 기본관리 · Basic" },
  { id: "notice", label: "공지·업무", src: "/images/company/schedule.webp", title: "공지와 업무를 모아서.", description: "공지 작성과 업무 관리를 같은 공간에서 진행합니다.", points: ["공지·업무센터에서 작성", "확인해야 할 내용을 한곳에"], plan: "공지·업무센터 · Premium" },
  { id: "chat", label: "회사 채팅", src: "/images/company/routes.webp", title: "업무 대화도 같은 공간에서.", description: "회사 채팅방을 통해 기사와 업무에 필요한 내용을 주고받습니다.", points: ["회사·팀의 업무 대화", "기사앱과 연결되는 소통"], plan: "회사 채팅 3개 · Basic" },
  { id: "analytics", label: "운영통계", src: "/images/company/chat.webp", title: "운영 기록을 통계로.", description: "기간별 배송 수량과 운영 지표를 확인합니다.", points: ["월별 현황 조회", "운영 흐름을 지표로 확인"], plan: "운영통계 · Premium" },
  { id: "menu", label: "전체 메뉴", src: "/images/company/settlement.webp", title: "필요한 업무를 찾기 쉽게.", description: "노선, 기사, 정산 등 회사 운영에 필요한 메뉴를 한곳에 정리했습니다.", points: ["노선·기사 등 기본관리", "정산 등 고급 기능은 Premium"], plan: "실제 이용 메뉴는 플랜별 상이" },
] as const;
