export function getQilBaseUrl() {
  const url = process.env.QIL_BASE_URL;
  if (!url) throw new Error("Missing QIL_BASE_URL env var");
  return url.replace(/\/$/, "");
}

export async function forwardToQil(path: string, payload: any) {
  const url = `${getQilBaseUrl()}${path}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = await res.json().catch(() => ({
    ok: false,
    error: "Invalid JSON response from QIL",
  }));

  return { status: res.status, json };
}
