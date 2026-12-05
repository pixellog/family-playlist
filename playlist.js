// 플레이리스트 링크: 뮤직 앱의 공개 플레이리스트 링크로 바꾸면 됩니다.
export const PLAYLIST_URL =
  "https://music.apple.com/kr/playlist/todays-hits/pl.f4d106fed2bd41149aaacabb233eb5eb";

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
