const YT = "https://www.googleapis.com/youtube/v3";
const j = async (u: string) => { const r = await fetch(u, { cache: "no-store" }); if (!r.ok) throw new Error(r.status + " " + u.split("?")[0]); return r.json(); };
export async function youtube() {
  const k = process.env.YOUTUBE_API_KEY; if (!k) throw new Error("YOUTUBE_API_KEY missing");
  const c = (await j(`${YT}/channels?part=statistics,contentDetails&forHandle=ashencrm&key=${k}`)).items?.[0];
  if (!c) throw new Error("YouTube channel not found");
  const ids = (await j(`${YT}/playlistItems?part=contentDetails&maxResults=12&playlistId=${c.contentDetails.relatedPlaylists.uploads}&key=${k}`)).items.map((i: any) => i.contentDetails.videoId);
  const v = ids.length ? (await j(`${YT}/videos?part=snippet,statistics&id=${ids.join(",")}&key=${k}`)).items : [];
  return {
    snap: { followers: +c.statistics.subscriberCount, views: +c.statistics.viewCount, posts: +c.statistics.videoCount },
    content: v.map((x: any) => ({ platform: "youtube", ext_id: x.id, title: x.snippet.title, thumb: x.snippet.thumbnails?.high?.url || x.snippet.thumbnails?.medium?.url, url: "https://www.youtube.com/watch?v=" + x.id, views: +x.statistics.viewCount, likes: +(x.statistics.likeCount || 0), published_at: x.snippet.publishedAt })),
  };
}
export async function instagram() {
  const id = process.env.IG_USER_ID?.trim(), t = process.env.IG_ACCESS_TOKEN?.trim();
  if (!id || !t) throw new Error("IG_USER_ID or IG_ACCESS_TOKEN missing from environment (restart the server after editing .env.local)");
  const G = "https://graph.facebook.com/v21.0/" + id;
  const d = await j(`${G}?fields=followers_count,media_count&access_token=${t}`);
  let content: any[] = [];
  try { // posts are optional: followers still save if this part fails
    const m = await j(`${G}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,like_count,timestamp&limit=12&access_token=${t}`);
    content = (m.data || []).map((x: any) => ({ platform: "instagram", ext_id: x.id, title: (x.caption || "").slice(0, 90), thumb: x.thumbnail_url || x.media_url, url: x.permalink, views: null, likes: x.like_count ?? null, published_at: x.timestamp }));
  } catch (e: any) { console.error("instagram posts skipped:", e.message); }
  return { snap: { followers: d.followers_count, views: null, posts: d.media_count }, content };
}
