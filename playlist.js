// 플레이리스트 링크(만화 속 클래식): 뮤직 앱의 공개 플레이리스트 링크로 바꾸면 됩니다.
export const PLAYLIST_URL =
  "https://music.apple.com/kr/playlist/%EB%A7%8C%ED%99%94-%EC%86%8D-%ED%81%B4%EB%9E%98%EC%8B%9D/pl.u-MDAWvJDCJWJMLd";

const ALLOWED_HOSTS = new Set(["music.apple.com", "embed.music.apple.com"]);

export function toEmbedUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || !ALLOWED_HOSTS.has(parsed.hostname)) {
      return null;
    }
    return "https://embed.music.apple.com" + parsed.pathname;
  } catch {
    return null;
  }
}
