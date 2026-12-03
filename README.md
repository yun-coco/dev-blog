# Dev Blog

Fuwari 기반 개발 블로그입니다. 화면 스타일은 Astro Theme Pure의 색상과 여백을 참고했습니다.

## 로컬 실행

Node.js 22.22.3 이상과 Corepack 또는 pnpm 9.14.4가 필요합니다.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

기본 주소는 http://localhost:4321 입니다. Pagefind 검색은 빌드한 뒤 미리보기에서 확인할 수 있습니다.

```sh
pnpm build
pnpm preview
```

글은 `src/content/posts/`에 Markdown 또는 MDX로 추가합니다. `hello-blog.md`는 발행과 검색을 확인하는 예시입니다. `pnpm new-post <파일명>`으로 front matter가 채워진 새 글 파일을 만들 수 있습니다. `draft: true`인 글은 발행하지 않습니다.

## 검증 명령

```sh
pnpm lint    # ESLint 검사
pnpm check   # Astro 타입·글 front matter 검사
pnpm build   # 정적 빌드와 Pagefind 검색 색인 생성
```

코드와 글 작성 규칙, 커밋·브랜치 규칙은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. 프로젝트 문서 안내는 [AGENTS.md](AGENTS.md)에 있습니다.

## Cloudflare Pages 연결

GitHub 저장소를 연결한 뒤 프로덕션 브랜치는 `main`, 빌드 명령은 `pnpm build`, 출력 디렉터리는 `dist`로 설정합니다. Node.js 22.22.3 이상을 사용하세요. PR 미리보기와 main 자동 발행은 연결 후 실제 배포에서 확인합니다.

정식 사이트 주소를 고정하려면 Cloudflare Pages 환경 변수에 `SITE_URL`을 설정하세요. 기본값은 Cloudflare가 제공하는 `CF_PAGES_URL`입니다.

[Fuwari 원본](https://github.com/saicaca/fuwari) · [스타일 참고 Astro Theme Pure](https://github.com/cworld1/astro-theme-pure)
