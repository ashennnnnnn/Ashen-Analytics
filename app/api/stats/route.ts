import { db } from "@/lib/refresh";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const s = db();
    const [a, b] = await Promise.all([
      s.from("snapshots").select("platform,followers,views,posts,taken_at").order("taken_at"),
      s.from("content").select("*").order("published_at", { ascending: false }).limit(40),
    ]);
    return Response.json({ snapshots: a.data || [], content: b.data || [], error: !!(a.error || b.error) });
  } catch { return Response.json({ snapshots: [], content: [], error: true }); }
}
