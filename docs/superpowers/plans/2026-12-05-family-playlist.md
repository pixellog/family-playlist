# 가족 플레이리스트 페이지 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 공개 Apple Music 플레이리스트를 임베드로 재생하는 정적 페이지를 만들어 GitHub Pages에 올린다.

**Architecture:** 정적 파일 3개. `playlist.js`가 플레이리스트 링크 상수와 링크→임베드 주소 변환 함수를 가지고, `index.html`이 이를 모듈로 불러와 iframe에 넣는다. 테스트는 Node 내장 테스트 러너로 변환 함수만 검증한다.

**Tech Stack:** HTML/CSS, 브라우저 ES 모듈, Node 24 `node:test`, git + `gh`, GitHub Pages

**Spec:** `family-playlist/DESIGN.md`

## Global Constraints

- 외부 라이브러리 없음, 빌드 단계 없음
- 화면 문구: 제목 "우리 가족 플레이리스트", 하단 안내 "전곡 재생은 Apple 계정으로 로그인한 상태에서만 됩니다"
- 예시 플레이리스트: `https://music.apple.com/kr/playlist/todays-hits/pl.f4d106fed2bd41149aaacabb233eb5eb` (오늘의 히트곡, 확인됨)
- 임베드 높이 약 450px, 전체 폭; 다크 톤
- 저장소: `pixellog/family-playlist` (공개), 주소 `https://pixellog.github.io/family-playlist/`
- 홈 화면 추가: `apple-mobile-web-app-capable`, `apple-mobile-web-app-title`, `apple-touch-icon`

## Review Focus

1. 공유 시트에서 복사한 링크에 `?ls=1` 같은 쿼리가 붙음 → 쿼리를 떼고 정상 임베드
2. 이미 `embed.music.apple.com` 주소를 붙여 넣음 → 그대로 사용
3. Apple Music 링크가 아님(빈 값·오타) → iframe 대신 "플레이리스트 링크를 확인해 주세요" 표시
4. 아이폰 좁은 화면(375px) → 가로 스크롤 없이 플레이어 전체 폭
5. 로그인 안 된 기기 → 미리듣기만 됨; 하단 안내 문구로 설명(코드로 해결할 항목 아님)

---

### Task 1: 페이지 (`playlist.js` + `index.html` + 아이콘)

**Files:**
- Create: `family-playlist/playlist.js`
- Create: `family-playlist/index.html`
- Create: `family-playlist/icon.svg`, `family-playlist/apple-touch-icon.png` (180×180, `sips`나 `qlmanage`로 SVG에서 변환)
- Test: `family-playlist/playlist.test.mjs`

**Interfaces:**
- Produces: `export const PLAYLIST_URL: string`, `export function toEmbedUrl(url: string): string | null`

- [ ] **Step 1: 실패하는 테스트 작성** (`playlist.test.mjs`, `node:test` + `node:assert/strict`)
  - `toEmbedUrl(PLAYLIST_URL)` === `https://embed.music.apple.com/kr/playlist/todays-hits/pl.f4d106fed2bd41149aaacabb233eb5eb`
  - 같은 링크 + `?ls=1` → 위와 동일
  - `https://embed.music.apple.com/kr/playlist/x/pl.abc` → 그대로
  - `""`, `"hello"`, `"https://example.com/playlist/pl.abc"` → `null`
- [ ] **Step 2:** `node --test family-playlist/` 실행 → 모듈 없음으로 FAIL
- [ ] **Step 3:** `playlist.js` 구현 — `new URL()`로 파싱, 호스트가 `music.apple.com` 또는 `embed.music.apple.com`일 때만 `https://embed.music.apple.com` + pathname 반환, 실패 시 `null`
- [ ] **Step 4:** `node --test family-playlist/` → PASS
- [ ] **Step 5:** `index.html` 작성 — `<script type="module">`로 불러와 iframe 생성(`allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"`, `sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"`, height 450, width 100%), `null`이면 오류 문구. viewport·홈 화면 메타 태그, 다크 배경, 제목·안내 문구.
- [ ] **Step 6:** 브라우저 미리보기(로컬 정적 서버)에서 확인: 콘솔 오류 없음, iframe src가 위 임베드 주소, 375px 폭에서 `document.documentElement.scrollWidth <= 375`
- [ ] **Step 7:** `git init` 후 커밋 `feat: 가족 플레이리스트 페이지`

### Task 2: GitHub Pages 배포

**Files:** 없음(설정만)

- [ ] **Step 1:** `gh repo create pixellog/family-playlist --public --source family-playlist --push`
- [ ] **Step 2:** `gh api -X POST repos/pixellog/family-playlist/pages -f 'source[branch]=main' -f 'source[path]=/'`
- [ ] **Step 3:** 배포 완료 대기 후 `curl -s -o /dev/null -w '%{http_code}' https://pixellog.github.io/family-playlist/` → `200`, 그리고 `playlist.js`도 `200`
- [ ] **Step 4:** 미리보기 브라우저로 배포 주소를 열어 iframe 로드 확인
