---
title: FE 코드 컨벤션 - 코드 작성
date: 2026-12-04
tags: [convention, code]
---
# FE 코드 컨벤션 - 코드 작성

변수·상수, 함수, 타입을 작성할 때의 이름과 작성 방식 규칙.

- 적용 대상: 새로 쓰거나 고치는 코드. 규칙과 다른 기존 Fuwari 코드(`I18nKey`·`LinkPreset` enum, `getSortedPostsList` 등)는 규칙에 맞추려고 따로 고치지 않음
- 순서: 적용 단위가 작은 것(이름 하나) → 큰 것(폴더·저장소)
- 출처 우선순위: Google TypeScript 가이드(GTS) → Google JavaScript 가이드(GJS) → Airbnb 가이드(Airbnb)
  - 셋 다 없는 규칙은 출처 생략
  - 출처는 해당 문장 끝에 〔〕로 표시, 일부만 맞는 경우 괄호로 범위 설명

출처 링크

- GTS: [https://google.github.io/styleguide/tsguide.html](https://google.github.io/styleguide/tsguide.html)
- GJS: [https://google.github.io/styleguide/jsguide.html](https://google.github.io/styleguide/jsguide.html)
- Airbnb: [https://github.com/airbnb/javascript](https://github.com/airbnb/javascript) (React 편: [https://github.com/airbnb/javascript/tree/master/react](https://github.com/airbnb/javascript/tree/master/react))

## 목차

- 1. 변수·상수
  - 1-1. 이름
- 2. 함수
  - 2-1. 이름
  - 2-2. 작성 방식
- 3. 타입
  - 3-1. 이름
  - 3-2. 작성 방식

---

## 1. 변수·상수

### 1-1. 이름

#### 식별자 길이

- 2자 이상, 30자 이하
- 예외: `_`, `i`, `j`, `x`, `y`, `e` 〔Airbnb [23.1](https://github.com/airbnb/javascript#naming--descriptive) (한 글자 이름을 피한다. 30자 상한은 가이드에 없다)〕

#### 변수·파라미터

- camelCase 〔GTS [#rules-by-identifier-type](https://google.github.io/styleguide/tsguide.html#rules-by-identifier-type)〕

```ts
const postTitle = "블로그 시작하기";
```

#### 배열

- 복수형 사용
- `List` 접미사 금지

```ts
// good
const posts = ["a", "b"];
// bad
const postList = ["a", "b"];
```

#### boolean

- 변수와 boolean 반환 함수는 `is`, `has`로 시작 〔GJS [6.2.3](https://google.github.io/styleguide/jsguide.html#623-method-names) (`isFoo`·`hasFoo`만 언급)〕
- 가능 여부는 `can`으로 시작

```ts
const isDraft = false;
const canPublish = true;
function hasTags(tags: string[]): boolean {}
```

#### 상수

- 모듈 최상위에 선언하고 재할당하지 않는 값
- UPPER_SNAKE_CASE
- 함수 안의 `const`: 재할당하지 않아도 camelCase 〔GTS [#constants](https://google.github.io/styleguide/tsguide.html#constants), GJS [6.2.5](https://google.github.io/styleguide/jsguide.html#625-constant-names)〕

```ts
const PAGE_SIZE = 8;
```

#### 값을 묶은 객체

- UPPER_SNAKE_CASE
- 키: camelCase 〔GTS [#constants](https://google.github.io/styleguide/tsguide.html#constants)〕

```ts
const THEME_LABEL = {
	lightMode: "라이트",
};
```

---

## 2. 함수

### 2-1. 이름

#### 기본 형식

- camelCase 사용 〔GTS [#rules-by-identifier-type](https://google.github.io/styleguide/tsguide.html#rules-by-identifier-type)〕

```ts
function helloWorld() {}
```

#### 일반 함수

- 동사로 시작 〔GJS [6.2.3](https://google.github.io/styleguide/jsguide.html#623-method-names) (메서드 이름은 보통 동사)〕

#### 변환 함수

- 값을 다른 모양으로 바꾸는 함수는 `to`로 시작
- `convert` 사용 금지

```ts
function toTagSlug(tag: string): string {}
```

#### 생성 함수

- 새 값·객체를 만드는 함수는 `create`로 시작

```ts
function createHello() {}
```

#### 걸러내기·찾기 함수

- 걸러서 배열 반환: `filter`로 시작
- 하나를 찾아 반환: `find`로 시작

#### 이벤트 처리 함수

- 이벤트 처리 함수: `handle`로 시작 〔Airbnb React [#ordering](https://github.com/airbnb/javascript/tree/master/react#ordering) (`handle` 접두사만. 단어 순서는 가이드에 없다)〕
- `handle` 뒤에 대상 + 이벤트 순 (`handleHomeClick`)

```ts
function handleHomeClick() {}
```

### 2-2. 작성 방식

#### 함수 선언 방식

- 모든 함수는 `function` 선언 (기존 Fuwari 코드와 맞춤)
- 함수에는 짧은 JSDoc 주석

```ts
/** 발행일 기준으로 글을 최신순 정렬해 돌려준다 */
export async function getSortedPosts() {}
```

---

## 3. 타입

### 3-1. 이름

#### 타입 이름

- PascalCase 사용 〔GTS [#rules-by-identifier-type](https://google.github.io/styleguide/tsguide.html#rules-by-identifier-type)〕
- `Type` 접미사 금지
- 구현체와 이름이 겹치면 도메인 이름으로 구분

```ts
// good
type Post = {};
// bad
type PostType = {};
```

### 3-2. 작성 방식

#### any

- `any` 금지 〔GTS [#any-type](https://google.github.io/styleguide/tsguide.html#any-type) (지양까지만)〕

#### interface와 type

- 객체 형태를 포함해 모두 `type` (기존 Fuwari 코드와 맞춤)

```ts
type Post = {
	title: string;
	draft: boolean;
};

type Theme = "light" | "dark" | "auto";
type PostSummary = Omit<Post, "draft">;
```

#### import type

- 타입만 가져올 때는 `import type` 사용 (ESLint 검사는 `.ts` 파일에만 켜져 있음)

#### enum

- `enum` 사용 금지
- 대체: 상수 객체 + 유니온 타입

```ts
const POST_SORT = {
	latest: "latest",
	oldest: "oldest",
} as const;

type PostSort = (typeof POST_SORT)[keyof typeof POST_SORT];
```
