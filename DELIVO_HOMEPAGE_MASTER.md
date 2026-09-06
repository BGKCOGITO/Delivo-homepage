# DELIVO 홈페이지 기준 문서

기준 버전: v1.2.0 · 2026-09-06
적용 원본: 사용자가 이번 대화에 첨부한 `Delivo-homepage-main(1).zip`

## 목적과 범위
대리점 대표·관리자가 실제 화면과 무료·유료 범위를 이해하고 회사웹에 가입하거나 가입 전 카카오 상담을 시작하게 한다.
수정 대상은 공개 홈페이지 프로젝트 `delivo-homepage`이다. 회사웹·앱 프로젝트 `delivo`의 인증, 데이터베이스, 사업자등록증 확인, 승인, 기사 초대 로직은 변경하지 않는다.

## 공식 연결
- 공개 홈페이지: https://delivo.bgkcogito.co.kr
- 회사웹 회원가입: https://delivo-eight.vercel.app/auth/signup
- 회사웹 로그인: https://delivo-eight.vercel.app/auth/login
- 요금 상세: https://delivo-eight.vercel.app/pricing
- DELIVO 카카오채널: https://pf.kakao.com/_zXkBX
- 회사앱: https://play.google.com/store/apps/details?id=kr.co.bgk.delivo.company
- 기사앱: https://play.google.com/store/apps/details?id=kr.co.bgk.delivo.driver

`lib/site.ts`를 링크·화면 데이터의 단일 기준으로 사용한다. WorkCraft 카카오채널 `_DCISX`와 혼용하지 않는다.

## 화면 원칙
1. 첫 화면은 택배 대리점 대표·관리자, 노선·근무표의 수정·공유 문제, Basic 무료 범위를 설명한다.
2. 주 행동은 `회사 무료가입`, 보조 행동은 `가입 전 카카오 상담`이다. 두 버튼은 모바일 하단에도 둔다.
3. 회원가입 버튼은 회사웹의 소개 화면을 거치지 않고 `/auth/signup`으로 같은 탭에서 이동한다.
4. 처음 고객에게 내부 광고 유입 7단계를 표시하지 않는다. 실제 이용 준비 3단계만 안내한다.
5. 실제 제공된 회사앱 이미지만 사용한다. 기능이 없는 지도·거리·배송경로·실시간 위치 화면을 생성해 넣지 않는다.
6. 화면 속 회사명·수치는 테스트 계정 예시로 표시한다. 가입 기업 수·리뷰·평점·업무절감률을 만들어 쓰지 않는다.
7. 회사 계열 파랑, 기사 계열 초록, 용차 주황, jobs 검정. 미래 서비스는 아래쪽의 작은 출시 안내로만 남긴다.
8. 회사앱·기사앱은 `출시`, Delivo jobs는 `출시 준비`, 용차앱은 `출시 예정`을 유지한다.

## 원본에서 유지한 요금
Basic: 무료 / 관리자 2명 / 직원·기사 50명 / 채팅 3개·팀 3개 / 기사·근무표·노선 기본관리.
Premium: 월 110,000원(VAT 포함) / 관리자 5명 / 직원·기사 150명 / 채팅 10개·팀 10개 / 정산·운영통계·공지업무·교육검사 등.
Premium Gold: 월 220,000원(VAT 포함) / 관리자·직원·기사·채팅·팀 무제한 / Premium 기능 포함.
정산은 Basic 무료 기능으로 광고하지 않는다. Premium 체험 기간·무료 제공을 임의로 보장하지 않는다.

## 범위 밖
- 이메일 인증 오류 수정 완료 또는 신규 가입 성공을 이 홈페이지 작업으로 주장하지 않는다.
- 사업자 확인·승인 절차를 없애거나 즉시 승인을 약속하지 않는다.
- 개인정보를 받는 새 문의 폼·DB·문자발송 기능을 추가하지 않는다. 문의는 기존 카카오채널·전화로 연결한다.
- 완전한 광고 가입전환 추적 또는 카카오 상담완료 추적을 구현했다고 주장하지 않는다.
- 별도 요청 없이 운영 배포나 광고 계정 변경을 실행하지 않는다.

## 파일 역할
- `app/page.tsx`: 전환 중심 홈페이지
- `app/globals.css`: PC·태블릿·모바일 및 고정 문의 버튼
- `components/ScreenGallery.tsx`: 실제 화면 탭·확대·키보드 조작
- `components/Header.tsx`: 주요 메뉴·모바일 메뉴
- `components/ActionLink.tsx`: 가입·상담·설치 목적별 링크
- `components/InquiryTemplate.tsx`: 문의 문구 복사 및 복사 불가 시 텍스트 제공
- `components/LandingEvents.tsx`, `lib/landing.ts`: 홈페이지 클릭 이벤트와 캠페인 파라미터 전달

## 클릭 측정의 한계
`delivo_landing_click`은 클릭 의도 이벤트다. `action`, `placement`, `page_type`만 dataLayer와 `delivo:landing-click` DOM 이벤트로 전달한다.
새 분석 서버·광고 픽셀·수집계정은 만들지 않았다. 별도 GTM/분석도구 연결이 없으면 대시보드에 수집되지 않는다.
회사웹 URL로 UTM·Google 클릭 식별자를 허용 목록에 따라 전달하며, 이름·이메일·전화번호 등의 임의 쿼리는 전달하지 않는다. 저장소에는 수집하지 않는다.
이 파라미터는 회사웹에서 로그인·가입 이후까지 별도로 보존·측정해야 최종 전환 분석에 사용할 수 있다.
가입 버튼 클릭은 실제 계정 생성이 아니며, 카카오 버튼 클릭은 친구 추가나 상담 완료가 아니다.

## 작업 시 유지
다음 수정에서도 이 문서, `PROJECT_STATUS.md`, `CHANGELOG.md`를 함께 갱신한다.
