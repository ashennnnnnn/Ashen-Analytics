import { refresh } from "@/lib/refresh";
export const dynamic = "force-dynamic";
export async function POST() {
  try { return Response.json(await refresh(2 * 60000)); } // each platform skips only if it refreshed in the last 2 minutes
  catch { return Response.json({ error: true }, { status: 500 }); }
}
