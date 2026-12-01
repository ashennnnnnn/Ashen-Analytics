import { refresh } from "@/lib/refresh";
export const dynamic = "force-dynamic";
export async function GET(r: Request) {
  if (!process.env.CRON_SECRET || r.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) return new Response("Unauthorized", { status: 401 });
  return Response.json(await refresh());
}
