# TEST REPORT — DELIVO Homepage v1.3.0

검증일: 2026-09-07

## 통과한 정적 검증
- `npm run check` 통과
- 회사 대표 가입 URL이 `/auth/signup`으로 직접 연결되는지 확인
- DELIVO 카카오 채널 유지 확인
- 회사앱·기사앱 Play Store 패키지 링크 유지 확인
- Basic/Premium/Premium Gold 가격 문자열 유지 확인
- 2026년 9월 30일까지 / Premium 14일 / 초기 세팅 문구 확인
- 최신 정책에 맞춰 기존 `이메일 인증을 진행합니다.` 문구가 제거됐는지 확인
- 사업자등록증·회사 승인 안내 유지 확인
- 주요 section id 중복 없음 확인
- 이미지 파일 경로 존재 확인
- 모바일 safe-area 및 reduced-motion CSS 유지 확인

## 이번 환경에서 완료하지 못한 검증
`npm ci`가 패키지 설치 중 제한시간을 초과해 Next.js 전체 의존성 설치를 끝내지 못했다.
따라서 아래는 배포 전 사용자 PC에서 실행 권장:

```powershell
npm ci
npm run typecheck
npm run lint
npm run build
```

## 기능 범위 주의
이번 ZIP은 공개 홈페이지 변경본이다.
실제 Premium 14일 자동 부여는 회사웹/Supabase 구독 로직과 별도 확인이 필요하다.
