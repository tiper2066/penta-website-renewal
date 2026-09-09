# 펜타시큐리티 정적 웹사이트 문서

이 문서 묶음은 펜타시큐리티 웹사이트 개편의 새 디자인을 **정적 웹페이지 프로토타입**으로 구현하기 위한 기준 문서입니다. 개발 착수 전 관련 부서와 협의할 때 사용할 프로토타입을 만드는 것이 목적입니다.

이전에는 편집 가능한 CMS 관리도구 데모를 목표로 했으나, 그 계획은 폐기되었습니다. 관련 문서는 `docs/archive/`에 보관되어 있습니다.

## 문서 구성

- [STATIC_SITE_PLAN.md](./STATIC_SITE_PLAN.md): 정적 웹사이트 개발 정식 기준 문서 (필독)
- [PROJECT_PLAN.md](./PROJECT_PLAN.md): 단계별 진행 요약
- [HANDOFF.md](./HANDOFF.md): 새 세션에서 이어서 작업하기 위한 인수인계
- [RESPONSIVE_IMPLEMENTATION_PLAN.md](./RESPONSIVE_IMPLEMENTATION_PLAN.md): 반응형 구현 상세 계획
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md): Figma/참고 이미지 기반 디자인 시스템 초안
- [typography-guide.md](./typography-guide.md): 텍스트 크기, 굵기, 색상 기준
- `archive/`: 폐기된 CMS 전제 문서 보관

## 기본 방향

- 콘텐츠는 별도 DB 없이 `src/content`의 **JSON 파일**에서 읽습니다.
- 공개 페이지 컴포넌트는 데이터 출처를 몰라야 합니다. 데이터 로딩은 `src/lib/content`가 담당하고, 컴포넌트는 props만 받습니다.
- 콘텐츠(데이터)와 표현(스타일)을 분리합니다. 픽셀/스타일 값은 콘텐츠 JSON에 넣지 않습니다.
- 페이지를 하나씩 계속 추가하며 사이트를 확장합니다.

## 큰 흐름

```mermaid
flowchart TD
  figmaDesign["Figma / ref-image 디자인"] --> designSystem["Design System"]
  designSystem --> pages["Next.js 정적 페이지"]
  jsonContent["src/content JSON"] --> loaders["src/lib/content 로더"]
  loaders --> pages
  pages --> responsive["반응형 구현"]
  responsive --> morePages["신규 페이지 지속 추가"]
```

## 현재 상태

- 완료 페이지: 메인(`/`), D.AMO 개요(`/products/data-security`), D.AMO 라인업 상세(`/products/data-security/[lineup]`)
- 콘텐츠 JSON 통일·반응형 완료. 메인 Hero 영상, 스크롤 등장, Stats 슬롯 숫자 반영.
- 배포: GitHub `main` → Vercel (환경변수 없음).
- 다음 단계: 신규 페이지 추가
