# CONTRIBUTING.md

코드와 글을 쓸 때 따르는 규칙이다.

## 명령어

패키지 매니저는 pnpm만 쓴다. (`preinstall`이 다른 매니저를 막는다.)

| 명령어 | 하는 일 |
| --- | --- |
| `pnpm dev` | 개발 서버 실행 (http://localhost:4321) |
| `pnpm check` | Astro 타입·콘텐츠 검사. 파일을 바꾸지 않는다 |
| `pnpm type-check` | `tsc --noEmit` 타입 검사 |
| `pnpm lint` | `src/`를 ESLint로 검사한다. 파일을 바꾸지 않는다 |
| `pnpm format` | Prettier 포맷. `src/` 파일을 고친다 |
| `pnpm build` | 정적 빌드(`dist/`)와 Pagefind 검색 색인 생성 |
| `pnpm preview` | 빌드 결과 미리보기. 검색은 빌드 뒤에만 동작한다 |
| `pnpm new-post <파일명>` | `src/content/posts/`에 글 파일과 front matter를 만든다. `--`를 붙이면 `--.md`가 만들어진다 |

## 글 작성 규칙

- 글은 `src/content/posts/`에 Markdown(`.md`) 또는 MDX로 둔다.
- 파일명은 영어 소문자 kebab-case로 짓는다. 예: `ai-frontend-tdd-retrospective.md`. 파일명이 글 주소가 된다.
- front matter는 `src/content/config.ts`의 스키마를 따른다. 스키마에 맞지 않으면 `pnpm check`와 `pnpm build`가 실패한다.

  | 필드 | 필수 | 설명 |
  | --- | --- | --- |
  | `title` | O | 글 제목 |
  | `published` | O | 발행일. 예: `2026-11-18T00:00:00Z` |
  | `description` | | 한두 문장 요약 |
  | `tags` | | 글에 걸쳐 공통으로 붙이는 키워드 배열 |
  | `category` | | 카테고리 하나 |
  | `draft` | | `true`면 발행하지 않는다. 기본값은 `false` |
  | `updated`, `image`, `lang` | | 선택 |

- `prevTitle`, `prevSlug`, `nextTitle`, `nextSlug`는 내부용이라 글에 쓰지 않는다.
- 쓰는 중인 글은 `draft: true`로 두고, 발행할 준비가 되면 `false`로 바꾼다.

## 코딩 컨벤션

기존 Fuwari 코드의 스타일을 따른다. 포맷은 `.prettierrc.mjs`, 린트는 `eslint.config.mjs`가 정한다.

### 포맷

- 들여쓰기는 탭, 문자열은 큰따옴표(`"`)를 쓴다.
- import 정렬은 ESLint가 한다. 직접 순서를 맞추지 않고 `node_modules/.bin/eslint --fix <파일>`로 정리한다.
- `pnpm format`은 `src/` 전체를 고친다. 작업 중에는 바꾼 파일만 검사하고 포맷한다: `node_modules/.bin/eslint <파일>`, `node_modules/.bin/prettier --write <파일>`
- 검사·포맷 대상은 `src/`뿐이다. `src/` 밖(`scripts/` 등)은 보지 않는다. CSS 파일, `src/content/`, `public` 폴더는 Prettier가 포맷하지 않는다.

### 네이밍

- **PascalCase**: 컴포넌트 파일(`PostCard.astro`), 타입
- **kebab-case**: 컴포넌트가 아닌 파일(`date-utils.ts`, `rehype-component-github-card.mjs`), 글 파일, 폴더
- **camelCase**: 변수, 함수, 파라미터
- **UPPER_SNAKE_CASE**: 모듈 최상위에서 선언하고 재할당하지 않는 상수. 함수 안의 `const`는 camelCase를 쓴다.
- 함수 이름은 동사+명사로 짓는다. 예: `getSortedPosts`, `formatDateToYYYYMMDD`

### 함수

- `function` 선언을 쓴다. 기존 Fuwari 코드와 맞추기 위해서다.
- 함수에는 짧은 JSDoc 주석을 단다.

  ```typescript
  /** 발행일 기준으로 글을 최신순 정렬해 돌려준다 */
  export async function getSortedPosts() { ... }
  ```

### 타입

- `any`는 쓰지 않는다.
- 객체 모양도 `type`으로 정의한다. 기존 코드(`src/types/config.ts`)와 맞추기 위해서다.
- 타입만 가져올 때는 `import type`을 쓴다. (ESLint는 `.ts` 파일만 검사하고 `.astro` 파일은 제외되어 있다.)

### Import

- 경로 별칭은 `tsconfig.json`에 정의된 것만 쓴다: `@components/*`, `@assets/*`, `@constants/*`, `@utils/*`, `@i18n/*`, `@layouts/*`, `@/*`
- 같은 폴더 안의 파일은 상대 경로를 써도 된다.

## 검증 실행 범위

테스트 러너가 없다. 대신 아래 명령으로 검증한다.

| 시점 | 실행할 것 |
| --- | --- |
| 작업 중 | `pnpm check`, 바꾼 파일에 ESLint 검사와 Prettier 포맷 |
| 글만 바꿨을 때 | `pnpm check` (front matter 스키마 검사). 화면은 `pnpm dev`로 확인 |
| 레이아웃·컴포넌트·설정(`astro.config.mjs` 등)을 바꿨을 때 | `pnpm check`와 `pnpm build` |
| PR을 `main`에 머지하기 전 | `pnpm lint`, `pnpm check`, `pnpm build`, Cloudflare Pages PR 미리보기에서 화면 확인 |

## 커밋 컨벤션

[Conventional Commits](https://www.conventionalcommits.org/) 형식을 따른다. 설명은 한국어로 쓴다.

```
<type>: <description>
```

| type | 쓰는 경우 |
| --- | --- |
| `feat` | 새 기능, 새 글 |
| `fix` | 버그 수정 |
| `docs` | 문서 변경 |
| `style` | 코드 포맷팅 (기능 변경 없음) |
| `refactor` | 리팩토링 |
| `perf` | 성능 개선 |
| `chore` | 빌드, 패키지, 설정 |
| `ci` | CI 설정 |
| `build` | 빌드 시스템 변경 |

예시:

```
feat: 첫 글 초안 추가
fix: 글 목록 날짜 정렬 오류 수정
docs: README에 로컬 실행 방법 보강
chore: Astro 버전 업데이트
```

## 브랜치 전략

`main` 하나와 작업 브랜치를 쓴다. `dev` 브랜치는 두지 않는다. `main`에 머지하면 자동으로 발행되고, 머지 전 확인은 PR마다 만들어지는 Cloudflare Pages 미리보기에서 한다.

| 브랜치 | 용도 | 만드는 곳 |
| --- | --- | --- |
| `main` | 발행 기준. 직접 커밋하지 않는다 | — |
| `feat/*` | 새 기능, 새 글 | `main` |
| `fix/*` | 버그 수정 | `main` |
| `refactor/*` | 리팩토링 | `main` |
| `docs/*` | 문서 변경 | `main` |
| `chore/*` | 빌드, 설정, 패키지 등 | `main` |

- 브랜치 이름은 `<type>/<kebab-case 설명>`으로 쓴다. 예: `feat/first-post`, `docs/project-docs`
- 작업 브랜치는 PR을 열어 **Squash and merge**로 `main`에 합친다. 스쿼시 커밋 메시지는 커밋 컨벤션을 따른다.
- 스쿼시 머지한 브랜치는 이어서 쓰지 않는다. 추가 작업은 `main`에서 새 브랜치를 만든다.
- `main`에는 강제 push하지 않는다.
