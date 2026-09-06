# 검증 기록 · 2026-09-06

## 소스 및 단위 검사
- `node scripts/check-source.mjs`: PASS.
- TypeScript transpile 문법 진단 13개 모듈: PASS.
- PostCSS 전체 스타일 구문 분석: PASS.
- 가입 경로 `/auth/signup`, 원본 카카오 ID, 회사·기사 Play 패키지, 원본 요금, 실제 이미지 경로: PASS.
- UTM/gclid 유지, 이메일/전화번호 등 허용 목록 외 파라미터 제외: PASS.
- 다른 호스트 링크 수정 금지, 잘못된 URL 반환 처리: PASS.
- 클릭 이벤트가 `sign_up`/상담 완료/광고 전환으로 오인되지 않게 중간 이벤트만 사용: PASS.

## 브라우저 확인
오프라인 Chromium에서 TSX를 변환한 컴포넌트와 실제 CSS·이미지를 렌더했습니다.
제작 환경에 프로젝트의 Next/React 패키지를 설치하지 못해, 로컬에 있는 React 16과 상태·참조·효과 호환 어댑터를 이용했습니다. next/image는 이미지 태그로 치환했습니다.
이 테스트는 화면 배치·상태 처리 로직·클릭 핸들러 검증이며, 실제 Next 16 / React 19 production 빌드 또는 hydration 검증이 아닙니다. 호환 어댑터는 배포 소스에 포함되지 않습니다.

뷰포트: 1440×1000, 1024×900, 768×1024, 430×932, 390×844, 360×800, 320×740.
전부 문서 가로 넘침 없음.
6개 화면 탭·원본 확대·ESC 닫기·탭 좌우 키·메뉴 닫기·FAQ·클립보드 성공/실패 대체 UI를 확인했습니다.

첨부한 화면 미리보기도 이 오프라인 렌더 기준입니다. 실제 브라우저의 시스템 글꼴과 이미지 최적화 결과에는 차이가 있을 수 있습니다.

## 네트워크/배포 한계
npm registry 호스트 DNS 조회가 실패해 `npm ci`를 완료하지 못했습니다. 원본 의존성이나 Next/React 버전을 낮추지 않았습니다.
외부 카카오·Play Store·회사웹은 테스트 계정 생성이나 메시지 발송 없이 URL 구성만 점검했습니다.
전체 타입 검사, ESLint, Next 정식 빌드와 신규 회사 가입 완료는 사용자 환경에서 마지막으로 확인해야 합니다.

## 참고 구현 문서
- Next Image: https://nextjs.org/docs/app/api-reference/components/image
- Next image optimization: https://nextjs.org/docs/app/getting-started/images

위 링크는 구현 참고이며 Delivo의 가입 성과나 기능 효과를 증명하는 자료가 아닙니다.
