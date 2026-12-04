# AGENTS.md

- [README.md](README.md)
  - 소개: 로컬 실행 방법과 Cloudflare Pages 배포 설정
  - 항목: 로컬 실행, 빌드와 미리보기, 글 추가 위치, 검증 명령, Cloudflare Pages 연결
- [docs/blog-plan.md](docs/blog-plan.md)
  - 소개: 블로그를 어떻게, 왜 이렇게 만드는지 정리한 구축 계획과 스펙
  - 항목: 목표, 기술 선택 이유(Astro, Cloudflare Pages), 구성 스펙, 진행 순서와 완료 기준
- [CONTRIBUTING.md](CONTRIBUTING.md)
  - 소개: 코드와 글을 쓸 때 따르는 규칙 모음
  - 항목: 명령어, 글 작성 규칙, 포맷, 검증 실행 범위, 컨벤션 문서 링크
- 컨벤션 문서: [docs/convention/](docs/convention/)
  - [fe-convention-code.md](docs/convention/fe-convention-code.md): 변수·상수, 함수, 타입
  - [fe-convention-files-folders.md](docs/convention/fe-convention-files-folders.md): 파일 이름, export·import, 폴더 구조
  - [fe-convention-commit-branch.md](docs/convention/fe-convention-commit-branch.md): 커밋, 브랜치, 머지, PR
  - [fe-convention-docs.md](docs/convention/fe-convention-docs.md): 단계별 문서와 문서 버전

- `pnpm format`은 `src/` 전체를 고친다. 바꾸지 않은 파일이 수정되지 않도록, 작업 중에는 바꾼 파일에만 ESLint와 Prettier를 실행한다.
