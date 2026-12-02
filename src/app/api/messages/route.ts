import { cfEnv } from "@/lib/cf";
import { listMessages } from "@/lib/analytics-store";
import { corsHeaders, isAdmin } from "@/lib/admin-auth";

export async function OPTIONS(req: Request) {
  const env = await cfEnv();
  return new Response(null, { status: 204, headers: corsHeaders(req, env.STUDIO_ORIGIN) });
}

export async function GET(req: Request) {
  const env = await cfEnv();
  const headers = { ...corsHeaders(req, env.STUDIO_ORIGIN), "Cache-Control": "no-store" };
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401, headers });
  return Response.json({ messages: await listMessages(env.DB) }, { headers });
}
