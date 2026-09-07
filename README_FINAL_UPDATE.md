# DELIVO Homepage v1.3.0 적용 안내

## 이번 변경 핵심
- 출시 기념 **9월 한정 Premium 14일 무료 체험** 전면 노출
- 별도 체험 신청 없이 자동 적용되는 가입 메시지
- **초기 세팅 무료 지원** 강조
- 회사 등록 → 기사 초대 → 노선·근무표 설정 지원 안내
- 최신 가입정책에 맞춰 이메일 인증 안내 제거

## 배포
기존 `delivo-homepage` 프로젝트에 이 폴더 내용을 덮어쓴 후:

```powershell
npm ci
npm run check
npm run typecheck
npm run lint
npm run build
vercel --prod
```

배포 대상은 회사웹 `delivo`가 아니라 **공개 홈페이지 `delivo-homepage`** 프로젝트다.

- v1.3.1: 상단 헤더 CTA를 **Premium 14일 체험**으로 수정해 날짜 오인 가능성을 제거했습니다.
