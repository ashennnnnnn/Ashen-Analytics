import { createClient } from "@supabase/supabase-js";
import { youtube, instagram } from "./sources";
export const db = () => createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false }, global: { fetch: (u: any, o: any) => fetch(u, { ...o, cache: "no-store" }) } });
// Each platform is independent: one failing never blocks the other, and nothing is invented on failure.
export async function refresh(minAgeMs = 0) {
  const s = db(), out: any = {};
  for (const [p, f] of [["youtube", youtube], ["instagram", instagram]] as const) {
    try {
      if (minAgeMs) { const { data } = await s.from("snapshots").select("taken_at").eq("platform", p).order("taken_at", { ascending: false }).limit(1); if (data?.[0] && Date.now() - new Date(data[0].taken_at).getTime() < minAgeMs) { out[p] = "skipped (just refreshed)"; continue; } }
      const r = await f();
      let e = (await s.from("snapshots").insert({ platform: p, ...r.snap })).error; if (e) throw e;
      if (r.content.length) { e = (await s.from("content").upsert(r.content, { onConflict: "platform,ext_id" })).error; if (e) throw e; }
      out[p] = "ok";
    } catch (e: any) { console.error(p, "failed:", e.message); out[p] = "failed: " + (e.message || "error"); }
  }
  return out;
}
