import { cfEnv } from "@/lib/cf";
import { report } from "@/lib/analytics-store";
import { corsHeaders, isAdmin } from "@/lib/admin-auth";

export async function OPTIONS(req: Request) {
  const env = await cfEnv();
  return new Response(null, { status: 204, headers: corsHeaders(req, env.STUDIO_ORIGIN) });
}

export async function GET(req: Request) {
  const env = await cfEnv();
  const headers = { ...corsHeaders(req, env.STUDIO_ORIGIN), "Cache-Control": "no-store" };
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401, headers });
  const days = Math.min(Math.max(Number(new URL(req.url).searchParams.get("days")) || 30, 1), 400);
  try {
    return Response.json(await report(env.DB, days), { headers });
  } catch (err) {
    console.error("[analytics]", err);
    return Response.json({ error: "failed" }, { status: 500, headers });
  }
}
