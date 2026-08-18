# DELIVO 공식 홈페이지 신규 제작

## 권장 도메인
`https://delivo.bgkcogito.co.kr`

## 포함 내용
- 회사앱, 기사앱, 용차앱, Delivo jobs 전체 안내
- 역할별 앱 구조와 대표 색상
- 회사 운영 핵심 기능
- 회사앱 실제 화면 예시
- Basic / Premium / Premium Gold 요금 안내
- 회사앱·기사앱 우선 출시, 용차·구인구직 순차 출시 상태 안내
- 회사 가입·로그인·공개 요금·정책 페이지는 기존 운영 웹에 연결

## 배포
새 Vercel 프로젝트에 연결한 뒤 배포합니다.

```powershell
npm install
npm run build
vercel --prod
```

배포 후 Vercel Domains에서 `delivo.bgkcogito.co.kr`을 연결하세요.
