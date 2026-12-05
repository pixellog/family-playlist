import { test } from "node:test";
import assert from "node:assert/strict";
import { PLAYLIST_URL, toEmbedUrl } from "./playlist.js";

const SAMPLE =
  "https://music.apple.com/kr/playlist/todays-hits/pl.f4d106fed2bd41149aaacabb233eb5eb";
const EMBED =
  "https://embed.music.apple.com/kr/playlist/todays-hits/pl.f4d106fed2bd41149aaacabb233eb5eb";

test("예시 링크를 임베드 주소로 바꾼다", () => {
  assert.equal(toEmbedUrl(SAMPLE), EMBED);
});

test("현재 플레이리스트 링크는 만화 속 클래식 임베드 주소가 된다", () => {
  assert.equal(
    toEmbedUrl(PLAYLIST_URL),
    "https://embed.music.apple.com/kr/playlist/%EB%A7%8C%ED%99%94-%EC%86%8D-%ED%81%B4%EB%9E%98%EC%8B%9D/pl.u-MDAWvJDCJWJMLd"
  );
});

test("쿼리스트링은 제거된다", () => {
  assert.equal(toEmbedUrl(SAMPLE + "?ls=1"), EMBED);
});

test("이미 임베드 주소면 그대로 둔다", () => {
  const u = "https://embed.music.apple.com/kr/playlist/x/pl.abc";
  assert.equal(toEmbedUrl(u), u);
});

test("잘못된 링크는 null", () => {
  assert.equal(toEmbedUrl(""), null);
  assert.equal(toEmbedUrl("hello"), null);
  assert.equal(toEmbedUrl("https://example.com/playlist/pl.abc"), null);
  assert.equal(toEmbedUrl("http://music.apple.com/kr/playlist/todays-hits/pl.f4d106fed2bd41149aaacabb233eb5eb"), null);
  assert.equal(toEmbedUrl("javascript:alert(1)"), null);
  assert.equal(toEmbedUrl("https://music.apple.com.evil.com/kr/playlist/x/pl.abc"), null);
});
