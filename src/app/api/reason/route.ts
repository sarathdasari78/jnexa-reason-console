import { forwardToQil } from "@/lib/qil";

export async function POST(req: Request) {
  const body = await req.json();
  const text = body?.text;

  if (!text) {
    return Response.json(
      { ok: false, error: "Missing text input" },
      { status: 400 }
    );
  }

  const { status, json } = await forwardToQil("/reason", { text });

  return Response.json(json, { status });
}
