---
title: FE 코드 컨벤션 - 파일과 폴더
date: 2026-11-24
tags: [convention, file, folder]
---
# FE 코드 컨벤션 - 파일과 폴더

파일 이름, export·import 방식, `src/` 폴더 구조를 정한 규칙. Astro는 `src/pages/`만 필수이고 나머지 폴더 이름·파일 이름은 정해 두지 않아, 이 블로그의 기반인 Fuwari의 기존 구조를 기준으로 한다.

- 적용 대상: 새로 만들거나 고치는 코드. 규칙과 다른 기존 파일(`i18nKey.ts` 등)은 규칙에 맞추려고 따로 이름을 바꾸지 않음

## 목차

- 1. 파일
  - 1-1. 이름
  - 1-2. export
  - 1-3. import
- 2. 폴더 구조
  - 2-1. 이름
  - 2-2. 구조

---

## 1. 파일

### 1-1. 이름

#### 컴포넌트 파일

- PascalCase 사용

```
components/PostCard.astro
components/widget/TOC.astro
layouts/MainGridLayout.astro
```

#### 컴포넌트가 아닌 파일

- kebab-case 사용
- 한 단어 이름은 그대로 (`config.ts`, `icon.ts`)

```
utils/date-utils.ts
utils/url-utils.ts
plugins/rehype-component-github-card.mjs
```

#### 글 파일

- [CONTRIBUTING.md의 글 작성 규칙](../../CONTRIBUTING.md#글-작성-규칙)을 따름

### 1-2. export

#### default export

- 새로 쓰는 `.ts` 코드: default export 금지, named export만 사용
- 기존 default export(`I18nKey` 등): 그대로 둠
- `.astro` 파일: 파일 하나가 컴포넌트 하나라 export 선언이 없음

#### named export 위치

- 선언 앞에 바로 `export`

```ts
export function formatDateToYYYYMMDD(date: Date): string {}
```

### 1-3. import

#### 경로

- `tsconfig.json`의 별칭 사용: `@components/*`, `@assets/*`, `@constants/*`, `@utils/*`, `@i18n/*`, `@layouts/*`, `@/*`
- 같은 폴더 안 파일: 상대 경로 가능

#### 정렬

- ESLint가 정렬함
- 직접 순서를 맞추지 않음

---

## 2. 폴더 구조

- 공식 문서: [Project structure](https://docs.astro.build/en/basics/project-structure/)
- 이 문서의 구조는 Fuwari의 기존 구조이며, 기존 코드를 옮기지 않음

### 2-1. 이름

#### 폴더 이름

- kebab-case 사용
- 기존 폴더는 소문자 한 단어, 복수형(`components`, `utils`, `types`, `constants`)

### 2-2. 구조

#### `src/` 안 폴더

| 폴더 | 내용 |
| --- | --- |
| `pages` | 라우트. Astro 필수 폴더. 파일 경로가 주소가 됨 |
| `layouts` | 여러 페이지가 공유하는 화면 틀 |
| `components` | 컴포넌트. 하위에 `control`(버튼·페이지 이동 등 조작 요소), `misc`(이미지·라이선스·마크다운 등 기타), `widget`(사이드바 블록) |
| `content` | 글 (`posts`)과 콘텐츠 스키마 (`config.ts`) |
| `utils` | 순수 함수 (날짜, URL, 글 목록 가공 등) |
| `types` | 타입 정의 |
| `constants` | 상수 |
| `i18n` | 다국어 문구와 번역 함수 |
| `plugins` | markdown·rehype 플러그인 |
| `styles` | CSS·Stylus |
| `assets` | 빌드 때 처리되는 이미지 |
| `src/` 바로 아래 | 사이트 설정 `config.ts`, 전역 타입 `env.d.ts`·`global.d.ts` |

#### 규칙

- 폴더를 미리 만들지 않음. 해당 목적의 파일이 생길 때 만듦
- 컴포넌트는 `components`의 `control`·`misc`·`widget` 중 맞는 곳에 둠. 맞는 곳이 없으면 `components` 바로 아래
- 여러 곳에서 쓰는 함수·타입·상수는 `utils`·`types`·`constants`에 둠
