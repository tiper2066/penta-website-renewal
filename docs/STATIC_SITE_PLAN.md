# 펜타시큐리티 정적 웹사이트 개발 계획

이 문서는 이 프로젝트의 **정식 기준 문서**입니다. 기존 CMS 관리도구(Contents Management System) 데모 제작 계획은 폐기되었으며, 이 문서가 그 계획을 대체합니다.

## 1. 목적과 방향

### 목적

- 개편할 펜타시큐리티 웹사이트의 새 디자인을 **정적 웹페이지 프로토타입**으로 구현한다.
- 실제 개발 착수 전, 관련 부서와 협의할 때 사용할 시각적 프로토타입을 만든다.
- 페이지를 하나씩 계속 추가해 나가며 전체 사이트 형태를 완성해 간다.

### 폐기된 방향

- 마케터가 편집하는 CMS 관리도구(`/admin-demo`) 제작
- Payload CMS, PostgreSQL, MinIO 도입
- 사내망 Docker Compose 운영 전환

### 유지되는 방향

- **JSON을 콘텐츠 저장소(DB)로 사용한다.** 별도 DB 서버 없이 `src/content` 폴더의 JSON 파일에서 콘텐츠를 읽는다.
- Next.js + React + Tailwind CSS 기반 구현.
- 콘텐츠(데이터)와 표현(스타일)의 분리 원칙 유지.

## 2. 기술 스택

현재 구성을 그대로 사용한다.

- 프레임워크: Next.js 16 (App Router)
- UI: React 19 + Tailwind CSS v4
- 아이콘: `lucide-react`
- 폰트: Pretendard (로컬 woff2)
- 콘텐츠: `src/content`의 JSON 파일
- 배포 형태: GitHub `main` → Vercel (Next.js 프리셋). 환경변수 없음. `output: 'export'` 아님.

## 3. 현재 상태

### 완료된 페이지 (3개)

- 메인 페이지: `/`
- D.AMO 개요 페이지: `/products/data-security`
- D.AMO 라인업 상세 페이지: `/products/data-security/on-application`, `/on-db`, `/on-os`

### 콘텐츠 소스 현황

- 3개 페이지 모두 JSON 기반으로 통일 완료 (`src/content` → `src/lib/content` 로더 → 페이지/섹션 컴포넌트).
- 하드코딩되어 있던 D.AMO 개요/라인업 상세 콘텐츠를 `src/content/pages/*.json`으로 이관 완료.

### 진행 현황

1. 콘텐츠 JSON 통일 (하드코딩 → JSON): 완료
2. 기존 3개 페이지 반응형 구현: 완료 (세부 반영값은 `RESPONSIVE_IMPLEMENTATION_PLAN.md`의 "구현 완료 메모" 참조)
3. 메인 Hero 배경 영상 + 스크롤 등장/Stats 슬롯 모션: 완료
4. 신규 페이지 지속 추가: 진행 예정

### 다음 단계

- 신규 페이지 지속 추가 (아래 "신규 페이지 추가 표준 절차"와 "사이트맵 초안" 기준)

## 4. 콘텐츠 아키텍처 (JSON)

페이지가 늘어나도 관리 가능하도록 콘텐츠를 역할별로 분리한다.

```txt
src/content/
  site.json                         # 전역: site, navigation, footer
  pages/
    home.json                       # 메인 페이지 섹션 배열
    data-security.json              # D.AMO 개요 페이지 콘텐츠
    data-security-lineups.json      # D.AMO 라인업 상세 콘텐츠
```

로더/타입:

```txt
src/lib/content/
  types.ts                          # 전역 + 페이지별 콘텐츠 타입
  site.ts                           # 전역/홈 로더
  pages.ts                          # 제품/상세 페이지 로더 (getProductPage, getLineupDetail 등)
```

### 원칙

- 섹션/페이지 컴포넌트는 JSON을 직접 import하지 않고 **props로만** 콘텐츠를 받는다.
- 데이터 로딩 책임은 `src/lib/content`에 둔다.
- 콘텐츠 JSON에는 **픽셀 좌표나 스타일 값을 넣지 않는다.** 색상, 간격, 타이포그래피는 Tailwind theme / CSS 변수(`src/app/globals.css`)로 관리한다.
- 필드명은 의미 중심으로 지어, 콘텐츠 구조가 곧 사이트 구조가 되게 한다.

## 5. 실행 단계

### 단계 A. 프로젝트 재정의 및 CMS 잔재 제거

- 이 문서(`STATIC_SITE_PLAN.md`)를 기준 문서로 확정한다.
- 구 CMS 전제 문서는 `docs/archive/`로 이동하고 폐기 안내를 추가한다: `CMS_CONTENT_MODEL.md`, `DEMO_SCOPE.md`, `REQUIREMENTS_WORKSHOP.md`, `LOCAL_AND_DOCKER.md`.
- `README.md`, `PROJECT_PLAN.md`, `HANDOFF.md`를 정적 사이트 목적으로 갱신한다.
- `/admin-demo` 라우트를 제거하고, admin 전용으로만 쓰이던 컴포넌트를 정리한다.
- `package.json`의 프로젝트명, layout metadata 문구를 정적 사이트에 맞게 갱신한다.

### 단계 B. 콘텐츠 JSON 통일

- 전역/페이지 콘텐츠를 위 구조로 분리한다.
- D.AMO 개요 페이지의 하드코딩(`benefits`, `lineups`, `faqs`, 문제 제기, placeholder)을 `data-security.json`으로 이관한다.
- D.AMO 라인업 상세의 하드코딩(`cards`, `blocks`)을 `data-security-lineups.json`으로 이관한다.
- 페이지 파일은 로더에서 콘텐츠를 받아 렌더링만 담당하도록 리팩터링한다. **디자인/마크업은 변경하지 않는다.** 데이터 출처만 전환한다.

### 단계 C. 기존 3개 페이지 반응형 구현 (우선순위 최상)

- 기준: `docs/RESPONSIVE_IMPLEMENTATION_PLAN.md`의 확정 방향을 그대로 실행한다.
- 공통: Header 햄버거 + 우측 drawer, Footer accordion, `PrimaryCtaLink`/`TabLink` 모바일 규칙.
- 메인: Hero 도형 축소, ProductTabs 2열 grid + 비주얼 하단 배치, Subscribe 세로 stack, News 세로 리스트, Stats 2열 카드, Awards viewport별 visible count.
- D.AMO 개요/상세: Hero 1열, Benefits 1→2→4열, Lineup 카드 full-width, Tab 모바일 full-width, Detail 카드 padding/타이포 축소.
- 검증: 360 / 390 / 430 / 768 / 1024 / 1440px + `npm run lint`, `npm run typecheck`, `npm run build`.

### 단계 D. 신규 페이지 지속 추가

아래 "신규 페이지 추가 표준 절차"를 따라 사이트맵 우선순위대로 페이지를 추가한다.

## 6. 신규 페이지 추가 표준 절차

새 페이지를 만들 때는 항상 다음 순서를 따른다.

1. `src/content/pages/<page>.json`에 콘텐츠를 작성한다.
2. `src/lib/content`의 `types.ts`에 타입을, `pages.ts`에 로더를 추가한다.
3. `src/app/.../page.tsx`에서 공통 `SiteHeader` / `SiteFooter`와 공통 UI(`PrimaryCtaLink`, `TabLink`, 카드/FAQ/Hero 등 재사용 컴포넌트)로 페이지를 조립한다.
4. 처음부터 반응형 breakpoint 규칙(모바일 → 태블릿 → 데스크톱)을 적용한다.
5. `npm run lint`, `npm run typecheck`, `npm run build`로 검증한다.

### 공통 재사용 컴포넌트

이미 마련된 공통 컴포넌트:

- `src/components/layout/site-header.tsx`, `site-footer.tsx`: 전 페이지 공통 헤더/푸터 (모바일 drawer/accordion 포함)
- `src/components/ui/primary-cta-link.tsx`: 검은 배경 CTA (흰색 텍스트 보장)
- `src/components/ui/tab-link.tsx`: 상세 탭 링크 (반응형 폭)
- `src/components/ui/section-heading.tsx`: 섹션 제목 스타일
- `src/components/sections/faq-list.tsx`: FAQ 리스트 (heading + items)
- `src/components/ui/reveal-on-scroll.tsx`: 뷰포트 진입 시 한 번만 아래에서 올라오는 등장 (히어로·푸터·라인업 탭에는 쓰지 않음)
- `src/components/ui/slot-stat-value.tsx`: 통계 숫자의 슬롯 롤 (숫자만, 접미사/텍스트는 고정)

앞으로 반복 패턴이 생기면 다음도 공통 컴포넌트로 정리한다.

- 페이지 Hero (제목 + 보조 문구 + CTA)
- 카드 그리드 (Benefits 형태)
- 라인업/링크 카드

## 7. 사이트맵 초안 및 우선순위

현재 네비게이션 기준(`Products`, `Solutions`, `Resources`, `Support`, `Company`)으로 확장한다.

우선순위(권장):

1. 반응형 완성 (기존 3개 페이지) — 최우선
2. Products 하위 나머지 제품군 개요/상세
   - 웹 보안 WAPPLES: `/products/web-security` (+ 상세)
   - 인증 보안 iSIGN: `/products/authentication-security` (+ 상세)
   - 클라우드 보안 Cloudbric: `/products/saas` 또는 해당 경로 (+ 상세)
3. Company: 회사 소개 `/company`
4. Support: 문의 `/support/contact`
5. Resources: 뉴스/자료 목록 `/resources/news`, `/resources/downloads`
6. Solutions: `/solutions`

우선순위와 실제 경로/제품명은 협의 결과에 따라 조정한다. 새 페이지를 추가할 때마다 이 목록을 갱신한다.

## 8. 검증 기준

각 단계 완료 시 다음을 확인한다.

- `npm run lint` 통과
- `npm run typecheck` 통과
- `npm run build` 통과
- 브라우저에서 모바일/태블릿/데스크톱 폭 확인 (`RESPONSIVE_IMPLEMENTATION_PLAN.md` 체크리스트)
- 콘텐츠가 모두 JSON에서 렌더링되는지 확인

## 9. 관련 문서

- `docs/RESPONSIVE_IMPLEMENTATION_PLAN.md`: 반응형 구현 상세 계획 (유효)
- `docs/DESIGN_SYSTEM.md`: 디자인 시스템 초안 (유효)
- `docs/typography-guide.md`: 타이포그래피 기준 (유효)
- `docs/PROJECT_PLAN.md`: 전체 단계 요약 (본 문서 기준으로 갱신됨)
- `docs/HANDOFF.md`: 인수인계 (본 문서 기준으로 갱신됨)
- `docs/archive/`: 폐기된 CMS 전제 문서 보관
