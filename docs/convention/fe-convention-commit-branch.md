---
title: FE 코드 컨벤션 - 커밋과 브랜치
date: 2026-11-04
tags: [convention, commit, branch]
---
# FE 코드 컨벤션 - 커밋과 브랜치

커밋 메시지와 브랜치 운영·머지 방식을 정한 규칙.

## 목차

- 1. 커밋
- 2. 브랜치
  - 2-1. 이름
  - 2-2. 머지

---

## 1. 커밋

#### 형식

```
<type>: <description>
```

- [Conventional Commits](https://www.conventionalcommits.org/) 준수
- `description`은 한국어로 작성

#### type 종류


| type       | 뜻                 |
| ---------- | ----------------- |
| `feat`     | 새로운 기능, 새 글       |
| `fix`      | 버그 수정             |
| `docs`     | 문서 변경             |
| `style`    | 코드 포맷팅 (기능 변경 없음) |
| `refactor` | 리팩토링              |
| `perf`     | 성능 개선             |
| `test`     | 테스트 추가/수정         |
| `chore`    | 빌드, 패키지 매니저 설정 등  |
| `ci`       | CI 설정             |
| `build`    | 빌드 시스템 변경         |


#### 예시

```bash
feat: 첫 글 초안 추가
fix: 글 목록 날짜 정렬 오류 수정
docs: README에 로컬 실행 방법 보강
chore: Astro 버전 업데이트
```

---

## 2. 브랜치

### 2-1. 이름

#### 브랜치 종류


| 브랜치        | 용도                             | 만드는 곳  |
| ---------- | ------------------------------ | ------ |
| `main`     | 발행 기준. 직접 커밋하지 않는다             | —      |


- `dev` 브랜치는 두지 않음 (머지 전 확인은 PR마다 만들어지는 Cloudflare Pages 미리보기에서 함)
- 그 외 작업 브랜치: `<type>/*` (`main`에서 생성)
- `type`은 1장 "type 종류" 표를 따름

#### 브랜치 이름

- 형식: `<type>/<kebab-case 설명>`
- 예: `feat/first-post`, `docs/project-docs`

### 2-2. 머지

#### 머지 방식


| 방향                               | 방식               |
| -------------------------------- | ---------------- |
| 작업 브랜치(`feat`, `fix` 등) → `main` | Squash and merge |


#### 머지 규칙

- 작업 브랜치는 PR을 열어 합침
- PR 본문은 [`.github/pull_request_template.md`](../../.github/pull_request_template.md) 양식(작업 개요·작업 내용·논의할 점·스크린샷·미리보기)을 따름
- 스쿼시 커밋 메시지
  - 커밋 컨벤션 준수
  - 본문에 요약과 주요 변경 기재
  - 이유: 작업 브랜치의 개별 커밋이 `main`에 남지 않음
- 스쿼시 머지한 브랜치는 이어서 사용하지 않음 (추가 작업은 `main`에서 새 브랜치 생성)
- 강제 push
  - `main`: 금지
