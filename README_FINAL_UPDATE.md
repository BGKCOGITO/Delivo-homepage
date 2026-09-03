# DELIVO 공식 홈페이지 업데이트

## 권장 도메인
`https://delivo.bgkcogito.co.kr`

## 2026-09 출시·광고 유입 흐름 반영
- 광고·검색 → DELIVO 홈페이지 → 회사웹 → 회사 무료가입 → 회사등록 → 기사초대 → 기사앱 설치 흐름을 홈페이지에 명확히 표시
- 주요 CTA를 회사웹 첫 화면으로 연결하고, 회사웹에서 무료가입을 이어가도록 구성
- 회사앱·기사앱 상태를 `출시`로 변경
- Delivo jobs 상태를 `출시 준비`로 변경
- 회사앱 실제 화면 안내 문구를 정식 출시 기준으로 변경
- 헤더에 `시작 순서` 메뉴 추가

## 포함 내용
- 회사앱, 기사앱, 용차앱, Delivo jobs 전체 안내
- 역할별 앱 구조와 대표 색상
- 회사 운영 핵심 기능
- 회사앱 실제 화면 예시
- Basic / Premium / Premium Gold 요금 안내
- 회사 가입·로그인·공개 요금·정책 페이지는 기존 운영 웹에 연결

## 배포
새 Vercel 프로젝트에 연결한 뒤 배포합니다.

```powershell
npm install
npm run build
vercel --prod
```

배포 후 Vercel Domains에서 `delivo.bgkcogito.co.kr`을 연결하세요.
