# Handoff: 펜타시큐리티 정적 웹사이트

이 문서는 새 채팅에서 바로 이어서 작업하기 위한 인수인계 문서입니다.

## 프로젝트 개요

- 프로젝트 경로: `/Users/n22309002/Desktop/Cursor/penta-web-renewal`
- 목적: 개편 웹사이트 디자인의 **정적 프로토타입** 구현 (관련 부서 협의용). 개발 착수 전 사용.
- 콘텐츠 저장소: 별도 DB 없이 `src/content`의 JSON 파일.
- 기준 문서: [STATIC_SITE_PLAN.md](./STATIC_SITE_PLAN.md).

> 이전의 CMS 관리도구 데모/Payload/Docker 계획은 폐기되었습니다. 관련 문서는 `docs/archive/`에 보관되어 있습니다.

## 현재 상태

- 기술 스택: Next.js 16, React 19, Tailwind CSS v4, lucide-react, Pretendard 로컬 폰트.
- 완료 페이지 (3개):
  - 메인 `/`
  - D.AMO 개요 `/products/data-security`
  - D.AMO 라인업 상세 `/products/data-security/[lineup]` (`on-application`, `on-db`, `on-os`)
- 콘텐츠 소스: 모든 페이지가 `src/content` JSON + `src/lib/content` 로더 기반으로 통일 완료.
- 반응형: 위 3개 페이지 모바일/태블릿/데스크톱 대응 완료. 세부 반영값은 `RESPONSIVE_IMPLEMENTATION_PLAN.md`의 "구현 완료 메모" 참조.
- 메인 Hero: CSS 도형 대신 배경 영상(`/video/main-hero.webm`) + 포스터(`/img/main-hero.jpeg`). 좌측 타이틀 색은 영상 시각에 맞춰 검정↔흰색 (11–12초 검정→흰, 23–24초 흰→검정). `prefers-reduced-motion`이면 영상 정지·검정 텍스트.
- 스크롤 등장: `src/components/ui/reveal-on-scroll.tsx`. 히어로·푸터는 제외. 홈은 히어로 아래 섹션, D.AMO 개요는 히어로 아래 섹션, 라인업 상세는 **카드만**(탭/소개는 고정 — 탭 전환 시 흔들림 방지).
- 홈 Stats: `src/components/ui/slot-stat-value.tsx`. `strong`의 숫자만 슬롯처럼 롤하고 `+`/`%`/해외지사 문구는 고정. 동작 줄이기면 최종 값 즉시 표시.
- 배포: GitHub `main` → Vercel. 환경변수 없음. Framework Preset **Next.js**, Build `npm run build`, Install `npm install`, Output Directory 비움, Node 20+. `output: 'export'` 아님.
- 검증 상태: `npm run typecheck`, `npm run lint`, `npm run build` 모두 통과.
- 다음 단계: **신규 페이지 지속 추가** (STATIC_SITE_PLAN.md의 "신규 페이지 추가 표준 절차"와 "사이트맵 초안" 기준).

## Git / 원격 저장소

- 원격: `origin` = `https://github.com/tiper2066/penta-website-renewal.git` (기본 브랜치 `main`).
- 목적 변경에 따라 이전 저장소 대신 위 저장소를 사용합니다.
- `.gitignore`로 `node_modules`, `.next`, `next-env.d.ts` 등을 제외합니다.
- 작업 후 `git add -A && git commit && git push` 흐름으로 반영합니다.

## 코드 구조

```txt
penta-web-renewal/
  docs/
  ref-image/
  public/
    assets/
    fonts/
    img/           # main-hero.jpeg
    video/         # main-hero.webm
  src/
    app/
      page.tsx                                  # 메인
      products/data-security/page.tsx           # D.AMO 개요
      products/data-security/[lineup]/page.tsx  # D.AMO 라인업 상세
    components/
      layout/      # site-header, site-footer
      sections/    # hero, news, subscribe, product-tabs, stats, awards, section-renderer
      ui/          # primary-cta-link, tab-link, reveal-on-scroll, slot-stat-value 등
      visuals/     # figma-visuals (제품 비주얼 CSS 도형. HeroMainVisual은 제거됨)
    content/
      site.json                       # 전역: site, navigation, footer
      pages/
        home.json                     # 메인 섹션
        data-security.json            # D.AMO 개요
        data-security-lineups.json    # D.AMO 라인업 상세
    lib/
      content/     # types, site 로더, pages 로더
```

## 구현 원칙

- 공개 페이지 컴포넌트는 JSON을 직접 import하지 않고 props로만 콘텐츠를 받습니다.
- 데이터 로딩은 `src/lib/content`가 담당합니다.
- 콘텐츠 JSON에는 픽셀 좌표/스타일 값을 넣지 않습니다. 색상, 간격, 타이포는 `src/app/globals.css`의 CSS 변수와 Tailwind로 관리합니다.
- 신규 페이지는 [STATIC_SITE_PLAN.md](./STATIC_SITE_PLAN.md)의 "신규 페이지 추가 표준 절차"를 따릅니다.

## Figma / 참고 자료

- Figma URL: `https://www.figma.com/design/s10NvmcaLP3ytq56jH9zyd/Temp?node-id=135-2`
  - file key: `s10NvmcaLP3ytq56jH9zyd`, node id: `135:2`, canvas: `penta website demo`
  - 주요 프레임: `C type_01` D.AMO / `C type_02` WAPPLES / `C type_03` iSIGN / `C type_04` Cloudbric
- `ref-image/main_01.png`~`main_04.png`, `ref-image/main_01.html`: 데스크톱 시안 기준.
- `ref-image/products-visual/mask-cloud.png`: Cloudbric 구름 비주얼 CSS mask.

## 에셋 경로

```txt
public/
  assets/
    logos/ (penta-security.svg, damo.svg, wapples.svg, isign.svg, cloudbric.svg)
    awards/ (frost-sullivan.svg, gartner.svg, globee.svg, cyber-security.svg)
    products/ (damo-visual.svg, wapples-visual.svg, isign-visual.svg, cloudbric-visual.svg)
  img/
    main-hero.jpeg
  video/
    main-hero.webm
  fonts/
    pretendard/PretendardVariable.woff2
```

`public/fonts/pretendard/otf/`는 코드에서 쓰이지 않아 커밋하지 않았습니다.

## 검증

- `npm run dev`로 로컬 확인 (샌드박스에서는 `npm run dev -- --hostname 127.0.0.1`).
- 커밋/공유 전 `npm run lint`, `npm run typecheck`, `npm run build` 확인.
- 반응형은 360 / 390 / 430 / 768 / 1024 / 1440px 폭에서 확인.
- Vercel은 Next.js 프리셋 기본값으로 배포. 환경변수·커스텀 빌드 명령 없음.

## 다음 채팅 시작 문구 예시

```txt
docs/STATIC_SITE_PLAN.md 기준으로 신규 페이지를 추가해 주세요.
"신규 페이지 추가 표준 절차"(콘텐츠 JSON → 타입/로더 → 페이지 조립 → 반응형 → 검증)를
따르고, 공통 SiteHeader/SiteFooter와 재사용 컴포넌트를 활용해 주세요.
각 페이지 완료 후 lint/typecheck/build 검증을 해주세요.
```
