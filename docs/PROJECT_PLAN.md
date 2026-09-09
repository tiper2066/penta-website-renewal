# 펜타시큐리티 정적 웹사이트 개발 계획 (단계 요약)

이 문서는 단계별 진행 요약입니다. 상세 기준은 [STATIC_SITE_PLAN.md](./STATIC_SITE_PLAN.md)를 참조하세요.

> 참고: 기존의 CMS 관리도구 데모 → Payload CMS → Docker 운영 전환 계획은 폐기되었습니다. 관련 문서는 `docs/archive/`에 있습니다.

## 목표

개편할 펜타시큐리티 웹사이트의 새 디자인을 정적 웹페이지 프로토타입으로 구현합니다. 개발 착수 전 관련 부서와 협의할 때 사용합니다. 콘텐츠는 JSON을 저장소로 사용하며, 페이지를 하나씩 계속 추가해 나갑니다.

## 단계

### 1단계: 프로젝트 스캐폴딩

상태: 완료

- Next.js + Tailwind CSS + Pretendard + lucide-react 구성.
- `src/content` JSON과 `src/lib/content` 로더 구조.

### 2단계: 공개 페이지 구현

상태: 완료

- 메인 페이지 `/` (Header, Hero, News, Subscribe, ProductTabs, Stats, Awards, Footer).
- D.AMO 개요 페이지 `/products/data-security`.
- D.AMO 라인업 상세 페이지 `/products/data-security/[lineup]`.
- 메인 Hero는 배경 영상 + 타이틀 색 동기화. 홈/제품 페이지 스크롤 등장, 홈 Stats 슬롯 숫자.

### 3단계: 콘텐츠 JSON 통일

상태: 완료

- 콘텐츠를 `src/content/site.json`, `src/content/pages/*.json`으로 분리하고 하드코딩 데이터를 JSON으로 이관.
- 모든 페이지가 로더를 통해 JSON에서 콘텐츠를 읽도록 통일.

### 4단계: 반응형 구현

상태: 완료

- 기존 3개 페이지의 모바일/태블릿/데스크톱 대응.
- 상세 계획 및 실제 반영값: [RESPONSIVE_IMPLEMENTATION_PLAN.md](./RESPONSIVE_IMPLEMENTATION_PLAN.md).

### 5단계: 신규 페이지 지속 추가

상태: 예정

- [STATIC_SITE_PLAN.md](./STATIC_SITE_PLAN.md)의 "신규 페이지 추가 표준 절차"와 "사이트맵 초안" 기준으로 페이지 확장.

## 검증 기준

- `npm run lint`, `npm run typecheck`, `npm run build` 통과.
- 브라우저에서 반응형 폭(360~1440px) 확인.
- 모든 콘텐츠가 JSON에서 렌더링됨.

## 성공 기준

- 관련 부서가 프로토타입을 보고 개편 디자인 방향을 명확히 이해한다.
- 페이지가 일관된 패턴으로 추가되어 확장이 쉽다.
- 콘텐츠와 스타일이 분리되어 유지보수가 쉽다.
