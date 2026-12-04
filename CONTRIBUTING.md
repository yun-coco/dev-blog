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

기존 Fuwari 코드의 스타일을 따른다. 상세 규칙은 아래 문서에 있다.

- [코드 작성](docs/convention/fe-convention-code.md): 변수·상수, 함수, 타입
- [파일과 폴더](docs/convention/fe-convention-files-folders.md): 파일 이름, export·import, `src/` 폴더 구조
- [단계별 문서와 버전](docs/convention/fe-convention-docs.md): 단계별 문서 폴더 구성, 문서 버전 올리는 규칙

### 포맷

포맷은 `.prettierrc.mjs`, 린트는 `eslint.config.mjs`가 정한다.

- 들여쓰기는 탭, 문자열은 큰따옴표(`"`)를 쓴다.
- import 정렬이 어긋나면 `node_modules/.bin/eslint --fix <파일>`로 고친다.
- `pnpm format`은 `src/` 전체를 고친다. 작업 중에는 바꾼 파일만 검사하고 포맷한다: `node_modules/.bin/eslint <파일>`, `node_modules/.bin/prettier --write <파일>`
- 검사·포맷 대상은 `src/`뿐이다. `src/` 밖(`scripts/` 등)은 보지 않는다. CSS 파일, `src/content/`, `public` 폴더는 Prettier가 포맷하지 않는다.

## 검증 실행 범위

테스트 러너가 없다. 대신 아래 명령으로 검증한다.

| 시점 | 실행할 것 |
| --- | --- |
| 작업 중 | `pnpm check`, 바꾼 파일에 ESLint 검사와 Prettier 포맷 |
| 글만 바꿨을 때 | `pnpm check` (front matter 스키마 검사). 화면은 `pnpm dev`로 확인 |
| 레이아웃·컴포넌트·설정(`astro.config.mjs` 등)을 바꿨을 때 | `pnpm check`와 `pnpm build` |
| PR을 `main`에 머지하기 전 | `pnpm lint`, `pnpm check`, `pnpm build`, Cloudflare Pages PR 미리보기에서 화면 확인 |

## 커밋·브랜치·PR

[커밋과 브랜치](docs/convention/fe-convention-commit-branch.md)를 따른다. `main`에 머지하면 자동으로 발행된다.
